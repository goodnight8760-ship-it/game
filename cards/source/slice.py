from PIL import Image
import numpy as np, sys
I='/tmp/claude-0/-home-user/8307b701-dcc9-57d5-b0b6-85488f8584de/images/'
sheets={'10':['rat','crown','eye','camp','chest','cultist','ogre','imp','vampire'],
 '11':['ice','mage','mirror','sheep','elem','storm','meteor','skull','ghost'],
 '12':['knight','axe','golem','tree','dragon','sword','drop','hammer','arcane'],
 '13':['wolf','spider','bomb','bat','goblin','priest','banner','book','fire']}
def cuts(prof,n):
    # find dark gutter centers near n/3, 2n/3
    out=[]
    for t in (n/3,2*n/3):
        lo,hi=int(t-60),int(t+60);seg=prof[lo:hi];dark=np.where(seg<40)[0]
        if len(dark): out.append((lo+dark.min(),lo+dark.max()))
        else: out.append((int(t),int(t)))
    return out
for k,names in sheets.items():
    im=Image.open(I+k+'.webp').convert('RGB');a=np.asarray(im).astype(float).mean(2);W,H=im.size
    cx=cuts(a.mean(0),W);cy=cuts(a.mean(1),H)
    xs=[(0,cx[0][0]),(cx[0][1]+1,cx[1][0]),(cx[1][1]+1,W)];ys=[(0,cy[0][0]),(cy[0][1]+1,cy[1][0]),(cy[1][1]+1,H)]
    print(k,W,H,cx,cy)
    i=0
    for y0,y1 in ys:
        for x0,x1 in xs:
            c=im.crop((x0+3,y0+3,x1-3,y1-3));s=min(c.size);c=c.crop(((c.size[0]-s)//2,(c.size[1]-s)//2,(c.size[0]-s)//2+s,(c.size[1]-s)//2+s))
            c.save('gen/'+names[i]+'.png');i+=1
