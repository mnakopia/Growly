import re,glob,sys
bad=0;ids=set();n=0
for f in sorted(glob.glob('parts/d*.js')):
    for l in open(f):
        m=re.match(r"X\('(\w+)','(\w+)','([^']*)','([^']*)',\[([^\]]*)\]\);",l.strip())
        if m:
            n+=1; v=m.group(5).split(',')
            try: [float(x) for x in v]
            except: print('NAN',f,m.group(1)); bad+=1; continue
            if len(v)!=26: print('LEN',len(v),m.group(1)); bad+=1
            if m.group(1) in ids: print('DUP',m.group(1)); bad+=1
            ids.add(m.group(1))
        elif l.startswith('X('): print('PARSE',f,l[:50]); bad+=1
print(n,'entries',bad,'problems')
