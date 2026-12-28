from PIL import Image
import sys
O='tests/out/'; n=open(O+'tour.txt').read().split(); im=[Image.open(O+f't_{k}.png') for k in n]; w=int(sys.argv[1]) if len(sys.argv)>1 else 720; c=int(sys.argv[2]) if len(sys.argv)>2 else 2
h=int(w*im[0].height/im[0].width); o=Image.new('RGB',(w*c,h*((len(im)+c-1)//c)))
for i,m in enumerate(im): o.paste(m.resize((w,h)),(i%c*w,i//c*h))
o.save(O+'sheet.png')
