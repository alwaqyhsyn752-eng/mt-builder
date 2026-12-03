import re, sys
path = sys.argv[1]
with open(path, 'r') as f:
    content = f.read()

changed = False

# إضافة المستودع إلى pluginManagement
if 'pluginManagement {' in content and 'chaquo.com/maven' not in content:
    content = content.replace(
        'pluginManagement {',
        'pluginManagement {\n    repositories {\n        maven { url "https://chaquo.com/maven" }\n    }',
        1
    )
    changed = True

# إضافة المستودع إلى dependencyResolutionManagement (إن وجد)
if 'dependencyResolutionManagement {' in content and 'chaquo.com/maven' not in content:
    content = content.replace(
        'dependencyResolutionManagement {',
        'dependencyResolutionManagement {\n    repositories {\n        maven { url "https://chaquo.com/maven" }\n    }',
        1
    )
    changed = True

if changed:
    with open(path, 'w') as f:
        f.write(content)
    print("✓ Settings.gradle patched with Chaquopy repository")
else:
    print("✓ No changes needed (already patched or missing blocks)")
