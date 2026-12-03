import re, sys
path = sys.argv[1]
with open(path, 'r') as f:
    content = f.read()
if 'chaquo.com/maven' not in content:
    content = content.replace(
        'pluginManagement {',
        'pluginManagement {\n    repositories {\n        maven { url "https://chaquo.com/maven" }\n    }',
        1
    )
    with open(path, 'w') as f:
        f.write(content)
    print("✓ Settings.gradle patched")
else:
    print("✓ Already patched")
