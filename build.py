import glob
s=open('src.html',encoding='utf-8').read()
data='\n'.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob('parts/d*.js')))
feat=open('parts/logo.js',encoding='utf-8').read()+open('parts/giraffe.js',encoding='utf-8').read()+'\n'+open('parts/fa.js',encoding='utf-8').read()+'\n'+open('parts/fb.js',encoding='utf-8').read()+'\n'+open('parts/fc.js',encoding='utf-8').read()+'\n'+open('parts/fd.js',encoding='utf-8').read()+'\n'+open('parts/fe.js',encoding='utf-8').read()+'\n'+open('parts/ff.js',encoding='utf-8').read()
s=s.replace('/*__DATA__*/',data).replace('/*__FEATURES__*/',feat)
open('index.html','w',encoding='utf-8').write(s)
print(len(s)//1024,'KB')
