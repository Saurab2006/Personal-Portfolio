from PIL import Image
import numpy as np
from pathlib import Path

root = Path(__file__).resolve().parents[1]
source = np.asarray(Image.open(root/'public/assets/saurabh-hero.webp').convert('RGB')).astype(float)
eyes = [
    ([(120,159),(150,140),(185,115),(225,101),(270,100),(315,109),(350,120),(375,133)],
     [(120,159),(165,163),(210,162),(260,157),(310,148),(350,138),(375,133)]),
    ([(590,153),(620,131),(660,116),(700,113),(750,118),(790,135),(835,165)],
     [(590,153),(630,170),(680,178),(735,181),(790,177),(835,165)])
]
box = (730, 266, 990, 312)
x0,y0,x1,y1 = box
out = root/'public/assets/blink'
out.mkdir(exist_ok=True)
for frame in range(1,25):
    amount = frame/24
    patch = np.zeros((y1-y0,x1-x0,4), dtype=np.uint8)
    for upper_points,lower_points in eyes:
        upper = np.array(upper_points,dtype=float)/3 + [700,245]
        lower = np.array(lower_points,dtype=float)/3 + [700,245]
        xs = np.arange(max(x0,int(upper[0,0])), min(x1,int(upper[-1,0])+1))
        tops = np.interp(xs,upper[:,0],upper[:,1])
        bottoms = np.interp(xs,lower[:,0],lower[:,1])
        upper_colors = np.array([source[int(t)-12:int(t)-9,x].mean(axis=0) for x,t in zip(xs,tops)])
        lower_colors = np.array([source[int(b)+3:int(b)+6,x].mean(axis=0) for x,b in zip(xs,bottoms)])
        kernel = np.exp(-np.arange(-8,9,dtype=float)**2/24)
        kernel /= kernel.sum()
        def smooth_colors(colors):
            return np.stack([np.convolve(np.pad(colors[:,c],8,mode='edge'),kernel,mode='valid') for c in range(3)],axis=1)
        upper_colors = smooth_colors(upper_colors)
        lower_colors = smooth_colors(lower_colors)
        for index,x in enumerate(xs):
            top = np.interp(x,upper[:,0],upper[:,1])
            bottom = np.interp(x,lower[:,0],lower[:,1])
            gap = max(0,bottom-top)
            newtop = top + gap*.94*amount
            newbottom = bottom - gap*.06*amount
            edge = min(1,(x-upper[0,0])/5,(upper[-1,0]-x)/5)
            above = upper_colors[index]
            below = lower_colors[index]
            for y in range(y0,y1):
                if y < top-7 or y > bottom+1: continue
                alpha = min(1,max(0,(y-(top-7))/3),max(0,(bottom+1-y)/1.5),max(0,edge))
                if alpha <= 0: continue
                if y < newtop-1.5*amount:
                    t = max(0,min(1,(y-top+8)/max(1,bottom-top+8)))
                    color = above*(1-t*.55)+below*(t*.55)
                elif y <= newtop+1.5*amount:
                    t = abs(y-newtop)/max(.1,1.5*amount)
                    color = np.array([55,34,32])*(1-.2*t) + above*(.2*t)
                else:
                    sy = np.clip(top+(y-newtop)/max(.05,newbottom-newtop)*gap,0,source.shape[0]-2)
                    low = int(sy)
                    color = source[low,x]*(1-(sy-low)) + source[low+1,x]*(sy-low)
                patch[y-y0,x-x0,:3] = np.clip(color,0,255)
                patch[y-y0,x-x0,3] = int(alpha*255)
    Image.fromarray(patch,'RGBA').save(out/f'{frame:02}.webp',lossless=True,method=6)
print('Created 24 localized eyelid frames.')
