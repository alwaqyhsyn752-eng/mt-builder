import re
import sys
path = sys.argv[1]
with open(path, 'r') as f:
    content = f.read()
if 'NativeBridgePackage()' not in content:
    match = re.search(r'PackageList\(this\)\.packages\.apply\s*\{', content)
    if match:
        content = content[:match.end()] + '\n              add(NativeBridgePackage())' + content[match.end():]
        with open(path, 'w') as f:
            f.write(content)
        print('Successfully injected NativeBridgePackage')
    else:
        print('Could not find packages.apply block')
else:
    print('Already injected')
