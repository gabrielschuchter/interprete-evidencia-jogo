import math
def rrect_pts(x,y,w,h,r,step):
    # perimeter points of rounded rect, clockwise from top-left corner start
    pts=[]
    def arc(cx,cy,a0,a1):
        n=max(2,int(abs(a1-a0)*r/step))
        for i in range(n):
            a=a0+(a1-a0)*i/n
            pts.append((cx+r*math.cos(a),cy+r*math.sin(a),math.cos(a),math.sin(a)))
    def line(x0,y0,x1,y1,nx,ny):
        L=math.hypot(x1-x0,y1-y0); n=max(1,int(L/step))
        for i in range(n):
            t=i/n; pts.append((x0+(x1-x0)*t,y0+(y1-y0)*t,nx,ny))
    P=math.pi
    line(x+r,y,x+w-r,y,0,-1); arc(x+w-r,y+r,-P/2,0)
    line(x+w,y+r,x+w,y+h-r,1,0); arc(x+w-r,y+h-r,0,P/2)
    line(x+w-r,y+h,x+r,y+h,0,1); arc(x+r,y+h-r,P/2,P)
    line(x,y+h-r,x,y+r,-1,0); arc(x+r,y+r,P,1.5*P)
    return pts
def furry(x,y,w,h,r,step=2.6,amp=1.15,seed=1):
    pts=rrect_pts(x,y,w,h,r,step/2)
    out=[]
    for i,(px,py,nx,ny) in enumerate(pts):
        k=amp*(1.0 if i%2==0 else -0.15)*(0.75+0.25*math.sin(i*1.7+seed))
        out.append((px+nx*k,py+ny*k))
    d="M"+" L".join(f"{a:.2f} {b:.2f}" for a,b in out)+"Z"
    return d
head=furry(3.5,6,41,22,9,seed=1)
stem=furry(15,24,18,26,5,seed=2)
base=furry(7.5,46,33,15.5,6.5,seed=3)
print(head); print(stem); print(base)
