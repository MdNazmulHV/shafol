import base64,os
for root,dirs,files in os.walk('assets'):
 for f in files:
  if f.endswith('.webp.b64'):
   p=os.path.join(root,f); open(p[:-4],'wb').write(base64.b64decode(open(p).read())); os.remove(p)
print('assets decoded, b64 removed from deploy output')
