# Modules va packages

Module va package katta Python dasturini kichik, qayta ishlatiladigan va testlanadigan qismlarga ajratadi. To‘g‘ri import va loyiha strukturasi production backend uchun muhim.

## Dars maqsadi

Module yaratish, package tuzish, importlarni boshqarish, virtual environment va dependency’lardan xavfsiz foydalanish.

## Nimani o‘rganasiz?

### 1. Module

- Har bir `.py` fayl module ekanligi.
- Module ichidagi funksiya, class va constant.
- Kodni mas’uliyat bo‘yicha ajratish.
- Reusable public API.

### 2. Import sintaksisi

- `import module`.
- `from module import name`.
- Alias: `import numpy as np`.
- Wildcard import’dan qochish.

### 3. Import qidiruv yo‘li

- Current project va installed package.
- `sys.path` tushunchasi.
- Standard library, third-party va local import.
- Import nomi collision’i.

### 4. `__name__` va entry point

- Module import qilinganda `__name__`.
- To‘g‘ridan-to‘g‘ri ishlaganda `__main__`.
- `if __name__ == "__main__":`.
- Import vaqtida side effect’dan qochish.

### 5. Package

- Package — module’lar papkasi.
- `__init__.py` vazifasi.
- Subpackage.
- Public nomlarni export qilish.

### 6. Absolute va relative import

- Project root’dan absolute import.
- `.` va `..` relative import.
- Relative import chegaralari.
- Tushunarli import tanlash.

### 7. Circular import

- Ikki module bir-birini import qilishi.
- Partially initialized module.
- Shared type/module’ni ajratish.
- Architecture orqali muammoni yechish.

### 8. Standard library

- `pathlib`, `json`, `datetime`, `logging`, `collections`.
- Yangi dependency’dan oldin standard library’ni tekshirish.
- Dokumentatsiyadan API topish.

### 9. Virtual environment

- Har loyiha uchun alohida `.venv`.
- Yaratish, activate va deactivate.
- Interpreter tanlash.
- `.venv`ni Git’ga qo‘shmaslik.

### 10. `pip` va dependency

- Install, uninstall, list va show.
- Direct va transitive dependency.
- Version constraint.
- Dependency conflict.

### 11. `pyproject.toml`

- Project metadata.
- Runtime va development dependency.
- Build system.
- Tool konfiguratsiyalarini bir joyda saqlash.

### 12. Loyiha strukturasi

- `src/`, `tests/`, `docs/`, `scripts/`.
- Domain yoki layer bo‘yicha tashkil qilish.
- Root papkani ifloslantirmaslik.
- Test’larda bir xil import path.

### 13. Public va private API

- `_internal_name` kelishuvi.
- `__all__`.
- Package foydalanuvchisiga barqaror interface.
- Internal refactor’ni osonlashtirish.

### 14. Import performance va side effect

- Module bir process’da bir marta load bo‘lishi.
- Import cache.
- Import vaqtida database/network chaqirmaslik.
- Lazy import qachon kerak bo‘lishi.

## O‘rganish ketma-ketligi

- [ ] Module va import.
- [ ] `__name__` entry point.
- [ ] Package va `__init__.py`.
- [ ] Absolute/relative import.
- [ ] Virtual environment va pip.
- [ ] `pyproject.toml` va loyiha strukturasi.

## 6 soatlik dars rejasi

| Vaqt | Mavzu | Natija |
|---|---|---|
| 1-soat | Module va import | Utility module |
| 2-soat | Package va entry point | CLI package |
| 3-soat | Import path va circular import | Toza dependency graph |
| 4-soat | venv va pip | Izolyatsiyalangan muhit |
| 5-soat | pyproject va src layout | Professional repository |
| 6-soat | Test va mini-loyiha | Paketlangan task manager |

## Kod va struktura misoli

```text
task_manager/
├── pyproject.toml
├── README.md
├── src/
│   └── task_manager/
│       ├── __init__.py
│       ├── cli.py
│       ├── models.py
│       └── services.py
└── tests/
    └── test_services.py
```

```python
# src/task_manager/cli.py
from task_manager.services import list_tasks


def main() -> None:
    for task in list_tasks():
        print(task)


if __name__ == "__main__":
    main()
```

## Amaliy mashqlar

1. Calculator funksiyalarini alohida module’ga ajrating.
2. Module’ni ikki xil import usulida ishlating.
3. `__main__` guard qo‘shing.
4. Uch module’dan iborat package yarating.
5. Absolute import yozing.
6. Circular import yaratib, refactor bilan tuzating.
7. Yangi `.venv` yarating.
8. Dependency o‘rnating va olib tashlang.
9. `pyproject.toml` yarating.
10. Package public API’sini belgilang.

## Mini-loyiha — Paketlangan Task Manager

- `models`, `repository`, `services`, `cli` module’lari.
- `src` layout.
- Entry point.
- Runtime va dev dependency ajratish.
- Unit testlar.
- Toza muhitda install va run tekshiruvi.

## Ko‘p uchraydigan xatolar

- Fayl nomini standard library nomi bilan bir xil qilish.
- Wildcard import.
- Circular importni lokal import bilan yashirish.
- Import vaqtida kodni avtomatik bajarish.
- `.venv`ni Git’ga qo‘shish.
- Project root’ni qo‘lda `sys.path`ga qo‘shish.
- Dependency versiyasini nazoratsiz qoldirish.

## Yakuniy tekshiruv

- [ ] Module va package farqini bilaman.
- [ ] Import usullarini qo‘llay olaman.
- [ ] `__main__` guard vazifasini bilaman.
- [ ] Absolute va relative importni ajrataman.
- [ ] Circular importni refactor qilaman.
- [ ] Virtual environment yarata olaman.
- [ ] Pip bilan dependency boshqaraman.
- [ ] `pyproject.toml`ni tushunaman.
- [ ] `src` layout yarata olaman.
- [ ] Paketni toza muhitda ishga tushirdim.

## Darsni tugatish mezoni

- 10 ta mashq bajarilgan.
- Task Manager package ishlaydi va testdan o‘tadi.
- Circular import yo‘q.
- Checklist’ning kamida 9 tasi bajarilgan.
