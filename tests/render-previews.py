from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
import cairosvg,subprocess,os
from PIL import Image,ImageDraw,ImageFont
root=Path(__file__).resolve().parents[1]; tmp=root/'out/preview-frames'; out=root/'docs/previews'
def raster(p):
 p=Path(p); typ=p.stem.rsplit('-',1)[-1]; w,h={'portrait':(270,480),'square':(360,360),'wide':(480,270)}[typ];dest=out/(p.stem+'.png');cairosvg.svg2png(url=str(p),write_to=str(dest),output_width=w,output_height=h);return str(dest)
def video(d):
 d=Path(d); import json
 p=json.loads((root/'examples'/f'{d.name}.json').read_text());w,h=(360,640) if p['width']<p['height'] else (480,480) if p['width']==p['height'] else (640,360)
 dest=out/(d.name+'.mp4');proc=subprocess.Popen(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','image2pipe','-vcodec','png','-r','12','-i','-','-c:v','libx264','-threads','1','-pix_fmt','yuv420p','-movflags','+faststart',str(dest)],stdin=subprocess.PIPE)
 for f in sorted(d.glob('*.svg')):proc.stdin.write(cairosvg.svg2png(url=str(f),output_width=w,output_height=h))
 proc.stdin.close();assert proc.wait()==0;return str(dest)
if __name__=='__main__':
 with ProcessPoolExecutor(max_workers=6) as ex:
  print('Still previews:',len(list(ex.map(raster,tmp.glob('*.svg')))),flush=True)
  print('Example MP4s:',len(list(ex.map(video,[d for d in tmp.iterdir() if d.is_dir()]))),flush=True)
