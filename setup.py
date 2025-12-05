import os
import sys

def create_structure():
    print("📁 Создание структуры проекта АС 'Телеграф'...")
    
    project_structure = {
        'telegram-system': {
            'css': ['style.css', 'reset.css'],
            'js': ['main.js', 'router.js', 'components.js', 'api.js'],
            'pages': [
                'dashboard.html',
                'journals.html', 
                'administration.html',
                'reports.html',
                'templates.html',
                'nsi.html',
                'telegram-create.html',
                'telegram-edit.html',
                'user-profile.html'
            ],
            'images': [],
            'fonts': [],
            'docs': [],
            '': ['index.html', 'README.md', '.gitignore', 'package.json']
        }
    }
    
    for root, folders in project_structure.items():
        for folder, files in folders.items():
            folder_path = os.path.join(root, folder) if folder else root
            
            # Создаем папку
            if folder:
                os.makedirs(folder_path, exist_ok=True)
                print(f"📂 Создана папка: {folder_path}")
            
            # Создаем файлы
            for file in files:
                file_path = os.path.join(folder_path, file)
                with open(file_path, 'w', encoding='utf-8') as f:
                    if file.endswith('.json'):
                        f.write('{\n  "name": "telegram-system"\n}')
                    elif file == 'README.md':
                        f.write('# АС "Телеграф"\n\nПроект автоматизированной системы телеграфной связи.')
                    elif file == '.gitignore':
                        f.write('node_modules/\n.DS_Store\n*.log\n.env\n.idea/\nvscode/\n')
                print(f"📄 Создан файл: {file_path}")
    
    print("\n✅ Структура проекта успешно создана!")
    print("Дерево проекта:")
    print_tree()

def print_tree():
    """Печатает структуру проекта в виде дерева"""
    for root, dirs, files in os.walk('telegram-system'):
        level = root.replace('telegram-system', '').count(os.sep)
        indent = ' ' * 4 * level
        print(f'{indent}{os.path.basename(root)}/')
        subindent = ' ' * 4 * (level + 1)
        for file in files:
            print(f'{subindent}{file}')

if __name__ == "__main__":
    create_structure()