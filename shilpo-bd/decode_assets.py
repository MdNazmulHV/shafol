import base64,os
for r,d,fs in os.walk('assets'):
 for f in fs:
  if f.endswith('.webp.b64'):
   p=os.path.join(r,f); open(p[:-4],'wb').write(base64.b64decode(open(p).read()))
print('decoded')
