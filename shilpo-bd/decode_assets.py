import base64,os
for f in os.listdir('assets'):
 if f.endswith('.webp.b64'):
  open('assets/'+f[:-4],'wb').write(base64.b64decode(open('assets/'+f).read()))
print('assets decoded')
