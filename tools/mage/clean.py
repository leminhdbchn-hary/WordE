import numpy as np
from scipy.sparse import csr_matrix
col=np.load('vcol.npy'); good=np.load('good.npy'); tri=np.load('tri.npy'); uv=np.load('uv.npy'); co=np.load('co_eval.npy')
N=len(col)
P={'navy':(58,68,128),'teal':(48,165,168),'gold':(222,180,100),'skin':(242,192,165),'hair':(178,192,226),'brown':(124,80,58),'dark':(30,34,60)}
names=list(P);C=np.array([P[k] for k in names])/255.
def feat(c):
    l=c.mean(-1,keepdims=True)+1e-3
    return np.concatenate([c/l*0.6,l*1.2],-1)
d=((feat(col)[:,None,:]-feat(C)[None])**2).sum(2)
lab=d.argmin(1)
u,v=uv[:,0],uv[:,1]
face=good&((((u-760)/118)**2+((v-310)/92)**2)<1)
x,y,z=co[:,0],co[:,1],co[:,2]
r=np.hypot(x,y)
hid=~good
NAVY,TEAL,GOLD,HAIR=[names.index(k) for k in ('navy','teal','gold','hair')]
brim=(z>0.15)&(z<0.47)&(r>0.36)&(x<0.56)
cone=(z>=0.47)&(r<0.55)
ok_cone=(lab==NAVY)|(lab==TEAL)|(good&(lab==GOLD))
lab[cone&~ok_cone]=NAVY
rmax=np.zeros(N)
ang=np.arctan2(y,x);bins=((ang+np.pi)/(2*np.pi)*90).astype(int)%90
for b in range(90):
    m=brim&(bins==b)
    if m.any(): rmax[m]=r[m].max()
keepg=good&(lab==GOLD)&(x>0.5)
lab[brim&~keepg]=NAVY
lab[brim&(r>=rmax-0.03)]=GOLD
# majority filter outside face
e=np.r_[tri[:,[0,1]],tri[:,[1,2]],tri[:,[2,0]]]
A=csr_matrix((np.ones(2*len(e)),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(N,N)).tocsr();A.data[:]=1
K=len(C)
for it in range(6):
    oh=np.zeros((N,K));oh[np.arange(N),lab]=1
    nl=(A@oh+oh*1.2).argmax(1)
    lab=np.where(face,lab,nl)
for it in range(14):
    oh=np.zeros((N,K));oh[np.arange(N),lab]=1
    nl=(A@oh+oh*1.2).argmax(1)
    lab=np.where(hid&~face,nl,lab)
out=C[lab]
# keep a little of the original shading variation for non-face
lum=col.mean(1,keepdims=True);plum=out.mean(1,keepdims=True)
out=np.clip(out*(0.85+0.15*np.clip(lum/(plum+1e-3),0.6,1.4)),0,1)
out[face]=col[face]
print({k:int((lab==i).sum()) for i,k in enumerate(names)})
np.save('vcol_c.npy',out)
