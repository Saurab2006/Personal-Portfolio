from pathlib import Path
import math,struct,sys,urllib.request

root=Path(__file__).resolve().parents[1]
verts=[];faces=[];group=''
source = Path(sys.argv[1]) if len(sys.argv)>1 else None
if source:
    lines=source.read_text(encoding='utf-8').splitlines()
else:
    url='https://raw.githubusercontent.com/makehumancommunity/makehuman/master/makehuman/data/3dobjs/base.obj'
    with urllib.request.urlopen(url,timeout=60) as response:
        lines=response.read().decode('utf-8').splitlines()
for line in lines:
 t=line.split()
 if not t:continue
 if t[0]=='v':verts.append(tuple(map(float,t[1:4])))
 elif t[0]=='g':group=t[1]
 elif t[0]=='f' and group=='body':faces.append([int(v.split('/')[0])-1 for v in t[1:]])
def smooth(a,b,x):
 t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,s):return tuple(x*s for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def norm(a):return mul(a,1/max(1e-8,math.sqrt(dot(a,a))))
def rot(v,a,b):
 a=norm(a);b=norm(b);k=cross(a,b);c=dot(a,b)
 return add(add(v,cross(k,v)),mul(cross(k,cross(k,v)),1/max(1e-5,1+c)))
def base(v):return (v[0]*.85,(v[1]-6.3)*.85+1.43,(v[2]-.55)*.85)
rest=[(1.4,5.6,.55),(2.8,3.75,.2),(4.08,2.27,1.7),(4.97,1.24,2.68)]
targets=[(1.19,.835,0),(1.22,.09,.45),(.53,.15,.95),(.33,.13,1.34)]
def arm_weight(v):
 x,y,z=v
 ax=abs(x)
 expected=5.6-(ax-1.4)*1.23
 return smooth(1.18,1.85,ax)*smooth(-1.2,-.4,y-expected)
def pose(v):
 x,y,z=v;s=1 if x>=0 else -1;ax=abs(x)
 b=base(v);weight=arm_weight(v)
 if weight<=0:return b
 src=[(s*p[0],p[1],p[2]) for p in rest]
 dst=[(s*p[0],p[1],p[2]) for p in targets]
 seg=0 if ax<rest[1][0] else 1 if ax<rest[2][0] else 2
 t=max(0,min(1,(ax-rest[seg][0])/(rest[seg+1][0]-rest[seg][0])))
 rc=add(src[seg],mul(sub(src[seg+1],src[seg]),t))
 dc=add(dst[seg],mul(sub(dst[seg+1],dst[seg]),t))
 residual=mul(sub(v,rc),.85)
 def turn(i):
  source_dir=sub(src[i+1],src[i]); axis=norm(sub(dst[i+1],dst[i]))
  result=rot(residual,source_dir,axis)
  # Roll the wrist so the palm lies parallel to the keyboard.
  normal=rot((s*.8526,.4979,.1584),source_dir,axis)
  normal=norm(sub(normal,mul(axis,dot(normal,axis))))
  goal=norm(sub((0,1,0),mul(axis,axis[1])))
  angle=math.atan2(dot(axis,cross(normal,goal)),dot(normal,goal))
  if angle>math.pi/2:angle-=math.pi
  if angle<-math.pi/2:angle+=math.pi
  angle*=smooth(3.55,4.4,ax)
  result=add(add(mul(result,math.cos(angle)),mul(cross(axis,result),math.sin(angle))),mul(axis,dot(axis,result)*(1-math.cos(angle))))
  return (result[0],result[1]*(1-.28*smooth(4.05,4.55,ax)),result[2])
 delta=turn(seg)
 for joint in [1,2]:
  if abs(ax-rest[joint][0])<.23:
   f=smooth(rest[joint][0]-.23,rest[joint][0]+.23,ax)
   delta=add(mul(turn(joint-1),1-f),mul(turn(joint),f))
 posed=add(dc,delta)
 return add(mul(b,1-weight),mul(posed,weight))
kept=[]
for f in faces:
 if min(verts[i][1] for i in f)<3.35 and max(arm_weight(verts[i]) for i in f)<.05:continue
 cx=sum(verts[i][0] for i in f)/len(f);cy=sum(verts[i][1] for i in f)/len(f);cz=sum(verts[i][2] for i in f)/len(f)
 if (cy>6.22 and abs(cx)<1.1) or (cy>5.95 and abs(cx)<.58):mat=1
 elif abs(cx)>4.16 and cy>4.7:mat=1
 else:mat=0
 kept.append((f,mat))
used=sorted({i for f,m in kept for i in f})
remap={v:i for i,v in enumerate(used)}
positions=[];uv=[]
for i in used:
 v=verts[i];positions.extend(pose(v))
 uv.extend((max(0,min(1,.525+v[0]/1.8)),max(0,min(1,(v[1]-6.25)/2.2+.06))))
groups=[[] for _ in range(4)]
for f,m in kept:
 for j in range(1,len(f)-1):groups[m].extend([remap[f[0]],remap[f[j]],remap[f[j+1]]])
with (root/'public/assets/seated-figure.bin').open('wb') as o:
 o.write(struct.pack('<5I',len(used),*[len(g) for g in groups]))
 o.write(struct.pack('<%sf'%len(positions),*positions))
 o.write(struct.pack('<%sf'%len(uv),*uv))
 for g in groups:o.write(struct.pack('<%sI'%len(g),*g))
print('vertices',len(used),'triangles',sum(map(len,groups))//3,'groups',list(map(len,groups)))
