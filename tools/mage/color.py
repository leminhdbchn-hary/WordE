import bpy,numpy as np,bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from PIL import Image
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import dijkstra
from scipy import ndimage
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath="/mnt/user-data/uploads/983e94c8-Meshy_AI_Moonlit_Little_Mage_20261207_generate__1_.fbx")
arm=bpy.data.objects['Armature'];arm.data.pose_position='REST';bpy.context.view_layer.update()
me=bpy.data.objects['mesh_node'];dg=bpy.context.evaluated_depsgraph_get();ev=me.evaluated_get(dg);m=ev.to_mesh()
mw=ev.matrix_world.copy()
co=np.array([mw@v.co for v in m.vertices])
nm=np.array([(mw.to_3x3()@v.normal).normalized() for v in m.vertices])
tris=[]
m.calc_loop_triangles()
tri=np.array([t.vertices[:] for t in m.loop_triangles])
bvh=BVHTree.FromPolygons([tuple(c) for c in co],[tuple(t) for t in tri])
N=len(co);print('N',N)
vis=np.zeros(N,bool)
for i in range(N):
    x,y,z=co[i]
    hit=bvh.ray_cast(Vector((x,-10,z)),Vector((0,1,0)))
    if hit[0] is not None and hit[0].y>y-0.004: vis[i]=True
print('visible',vis.mean())
img=np.array(Image.open('/mnt/user-data/uploads/538b7463-phap_su_1.png').convert('RGB')).astype(np.float32)
nonwhite=np.abs(img-255).sum(2)>30
lab,_=ndimage.label(~nonwhite)
bg=np.isin(lab,np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))
fig=ndimage.binary_erosion(~bg,iterations=3)
ys,xs=np.where(~bg)
X0,X1,Y0,Y1=xs.min(),xs.max(),ys.min(),ys.max()
x0,x1,z0,z1=co[:,0].min(),co[:,0].max(),co[:,2].min(),co[:,2].max()
u=X0+(co[:,0]-x0)/(x1-x0)*(X1-X0); v=Y0+(z1-co[:,2])/(z1-z0)*(Y1-Y0)
ui=np.clip(np.round(u).astype(int),0,img.shape[1]-1);vi=np.clip(np.round(v).astype(int),0,img.shape[0]-1)
# small blur to reduce aliasing
imgb=ndimage.uniform_filter(img,size=(3,3,1))
col=imgb[vi,ui]/255.0
good=vis & fig[vi,ui] & (nm[:,1]<-0.08)
print('seeds',good.mean())
# graph
e=np.r_[tri[:,[0,1]],tri[:,[1,2]],tri[:,[2,0]]]
w=np.linalg.norm(co[e[:,0]]-co[e[:,1]],axis=1)+1e-6
G=csr_matrix((np.r_[w,w],(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(N,N))
seeds=np.where(good)[0]
dist,pred,src=dijkstra(G,directed=False,indices=seeds,min_only=True,return_predecessors=True)
out=col.copy()
hid=~good
from scipy.spatial import cKDTree
seeds=np.where(good)[0]
kd=cKDTree(co[seeds])
mir=co.copy(); mir[:,1]=-mir[:,1]
dd,ii=kd.query(mir[hid])
src_m=seeds[ii]
out[hid]=col[src_m]
# face override
fu,fv=u[src_m],v[src_m]
inface=((fu-760)/125)**2+((fv-300)/100)**2<1
nz=nm[hid,2]
hc=np.where((inface&(nz>-0.35))[:,None],np.array([163,176,207])/255,out[hid])
hc=np.where((inface&(nz<=-0.35))[:,None],np.array([37,44,76])/255,hc)
out[hid]=hc
print('face-override',inface.sum())
# light smoothing of hidden colors over mesh graph
e=np.r_[tri[:,[0,1]],tri[:,[1,2]],tri[:,[2,0]]]
A=csr_matrix((np.ones(2*len(e)),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(N,N))
deg=np.asarray(A.sum(1)).ravel()
for _ in range(2):
    sm=(A@out)/deg[:,None]
    out[hid]=0.5*out[hid]+0.5*sm[hid]
np.save('vcol.npy',out);np.save('tri.npy',tri);np.save('uv.npy',np.c_[u,v]);np.save('good.npy',good)
