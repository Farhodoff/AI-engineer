# Backend-focused AI Engineer: 35 haftalik to‘liq o‘quv rejasi

> Maqsad: Python poydevoridan boshlab production AI backend, AI agentlar, DevOps va Cloud darajasigacha yetib borish.
>
> Yuklama: **35 hafta × 6 kun × 6 soat = 1260 soat**.
>
> 7-kun: dam olish, takrorlash yoki tugallanmagan vazifalarni yakunlash.

---

# Rejadan foydalanish qoidalari

- [ ] Har kuni Git repository ichida kod yozish.
- [ ] Har dars yakunida kamida bitta commit qilish.
- [ ] Tayyor kodni ko‘chirmasdan, avval mustaqil yechim yozishga urinish.
- [ ] Har xatoni `learning-log.md` fayliga sabab va yechimi bilan yozish.
- [ ] Har hafta oxirida mini-loyiha yoki nazorat vazifasini yakunlash.
- [ ] Tushunilmagan mavzuni keyingi bosqichga qoldirmaslik.

## Har kunlik 6 soatlik format

| Vaqt | Mashg‘ulot |
|---|---|
| 1-soat | Nazariya, konspekt va asosiy tushunchalar |
| 2-soat | O‘qituvchi misolini yoki dokumentatsiyadagi misolni kodlash |
| 3–4-soat | Mustaqil amaliy mashqlar |
| 5-soat | Kichik real vazifa yoki loyiha qismi |
| 6-soat | Test, debugging, takrorlash, Git commit va qisqa hisobot |

## Har dars tugagach tekshiruv

- [ ] Mavzuni oddiy tilda tushuntira olaman.
- [ ] Dokumentatsiyaga qaramasdan asosiy kodni yoza olaman.
- [ ] Kamida 3 ta amaliy mashq bajardim.
- [ ] Xatolarni o‘zim debugging qildim.
- [ ] Kod uchun test yoki qo‘lda tekshiruv yozdim.
- [ ] Git commit qildim.

---

# 0-bosqich — Developer Tools, Git va GitHub

## 1-hafta — Terminal, muharrir va Python ish muhiti

### 1-kun — Kompyuter, terminal va filesystem asoslari

- [ ] Terminal, shell, command va process tushunchalarini o‘rganish.
- [ ] Absolute path, relative path, root va home directory farqini tushunish.
- [ ] `pwd`, `ls`, `cd`, `mkdir`, `touch`, `cp`, `mv`, `rm` buyruqlarini xavfsiz ishlatish.
- [ ] `clear`, `history`, Tab completion va `man`/`--help` bilan yordam olish.
- [ ] Amaliyot: terminal orqali `developer-workspace` papka tuzilmasini yaratish.
- [ ] Xavfsizlik: `rm -rf`, wildcard va noto‘g‘ri path xavfini tushuntirish.
- [ ] Natija: terminaldan papka va fayllarni mustaqil boshqarish.

### 2-kun — VS Code va samarali kod yozish muhiti

- [ ] VS Code workspace, Explorer, Search, Source Control va terminal panellarini o‘rganish.
- [ ] Python extension, interpreter tanlash va syntax highlighting.
- [ ] Command Palette va asosiy keyboard shortcutlardan foydalanish.
- [ ] Format on save, autosave va line ending tushunchalari.
- [ ] Breakpoint, step over, step into, variables va call stack bilan tanishish.
- [ ] Amaliyot: xatoli kichik Python dasturini debugger orqali tuzatish.
- [ ] Natija: kod yozish, ishga tushirish va debugging bitta muharrir ichida bajariladi.

### 3-kun — Python, virtual environment va pip

- [ ] System Python va loyiha interpreter’i farqini tushunish.
- [ ] `python -m venv .venv` orqali virtual environment yaratish.
- [ ] Environment’ni faollashtirish va o‘chirish.
- [ ] `python -m pip install`, `list`, `show`, `uninstall` buyruqlari.
- [ ] Global paket o‘rnatish muammolari va dependency isolation.
- [ ] Amaliyot: yangi muhit yaratib, bitta paket o‘rnatish va import qilish.
- [ ] Natija: loyiha dependency’lari boshqa loyihalarga ta’sir qilmaydi.

### 4-kun — Loyiha tuzilmasi va konfiguratsiya fayllari

- [ ] `src`, `tests`, `docs`, `scripts` papkalarining vazifasi.
- [ ] `README.md`, `.gitignore`, `.env.example` va `LICENSE` maqsadi.
- [ ] Markdown sarlavha, ro‘yxat, checkbox, link va code block yozish.
- [ ] Maxfiy `.env`, virtual environment va cache fayllarini ignore qilish.
- [ ] Amaliyot: professional Python repository skeleton yaratish.
- [ ] Natija: boshqa dasturchi tushuna oladigan loyiha tuzilmasi.

### 5-kun — Dependency va pyproject.toml

- [ ] Direct va transitive dependency farqini tushunish.
- [ ] Versiya pinning va reproducible environment maqsadi.
- [ ] `pyproject.toml` ichidagi project metadata va dependency bo‘limlari.
- [ ] Development dependency va production dependency’ni ajratish.
- [ ] Lock file nima uchun kerakligini tushunish.
- [ ] Amaliyot: kichik Python loyihasining dependency konfiguratsiyasini yaratish.
- [ ] Natija: yangi kompyuterda muhitni qayta tiklash yo‘riqnomasi.

### 6-kun — Developer muhiti mini-loyihasi

- [ ] Toza Python repository yaratish.
- [ ] `.venv`, `src`, `tests`, `.gitignore` va `README.md` qo‘shish.
- [ ] Bitta CLI dastur va uning ishga tushirish buyrug‘ini yozish.
- [ ] Dependency’larni deklaratsiya qilish.
- [ ] Loyihani o‘chirib yubormasdan yangi virtual muhitda qayta sinash.
- [ ] Yakuniy tekshiruv: boshqa odam faqat README orqali loyihani ishga tushira olishi.

## 2-hafta — Git, GitHub va jamoaviy ishlash

### 7-kun — Git asoslari

- [ ] Version control nima uchun kerakligini tushunish.
- [ ] Repository, working tree, staging area va commit tushunchalari.
- [ ] `git init`, `git status`, `git add`, `git commit`, `git log`.
- [ ] Yaxshi commit message: bitta mantiqiy o‘zgarish va aniq tavsif.
- [ ] Amaliyot: loyiha tarixida kamida 5 ta mantiqiy commit yaratish.
- [ ] Natija: faylning qaysi holatda ekanini `git status` orqali aniqlash.

### 8-kun — Git diff, restore va tarixni o‘rganish

- [ ] `git diff`, `git diff --staged` va commit farqlarini ko‘rish.
- [ ] `git show` va `git log --oneline --graph`.
- [ ] Fayldagi noto‘g‘ri o‘zgarishni xavfsiz qaytarish.
- [ ] `git restore` va `git revert` vazifalarini tushunish.
- [ ] Destructive `reset --hard` xavfini tushunish va ehtiyot bo‘lish.
- [ ] Amaliyot: ataylab xato kiritish, diff orqali topish va recover qilish.

### 9-kun — Branch va merge

- [ ] Main branch va feature branch workflow.
- [ ] `git branch`, `git switch`, `git merge`.
- [ ] Fast-forward va merge commit haqida tushuncha.
- [ ] Har bir yangi funksiya uchun alohida branch yaratish.
- [ ] Amaliyot: ikki feature branch yaratib, main’ga birlashtirish.
- [ ] Natija: tugallanmagan ish main branch’ni buzmaydi.

### 10-kun — Merge conflict va rebase tushunchasi

- [ ] Conflict nima sababdan paydo bo‘lishini tushunish.
- [ ] Conflict markerlarini o‘qish va kerakli kodni tanlash.
- [ ] Conflict yechgach test va commit qilish.
- [ ] Merge va rebase farqining boshlang‘ich tushunchasi.
- [ ] Public branch tarixini sababsiz qayta yozmaslik.
- [ ] Amaliyot: sun’iy conflict yaratish va mustaqil hal qilish.
- [ ] Natija: conflict paytida kod yo‘qotmasdan ishlash.

### 11-kun — GitHub, remote va Pull Request

- [ ] Local Git va GitHub remote repository farqi.
- [ ] `git remote`, `git push`, `git pull`, `git fetch`, `git clone`.
- [ ] SSH/HTTPS authentication haqida tushuncha.
- [ ] Issue, branch, Pull Request va code review oqimi.
- [ ] PR tavsifida maqsad, o‘zgarish, test va screenshot yozish.
- [ ] Amaliyot: GitHub’ga repository push qilish va Pull Request ochish.
- [ ] Natija: review fikridan keyin yangi commit bilan PR’ni yangilash.

### 12-kun — Git workflow va sifat avtomatizatsiyasi

- [ ] `.gitignore`ni tekshirish va secret commit qilmaslik.
- [ ] Formatter, linter va type checker farqini tushunish.
- [ ] Ruff/formatter va type checker’ni lokal ishga tushirish.
- [ ] Pre-commit hook orqali tekshiruvlarni commitdan oldin bajarish.
- [ ] GitHub Issue → branch → commit → PR → review → merge jarayoni.
- [ ] Mini-loyiha: kichik Python funksiyani to‘liq GitHub workflow bilan chiqarish.
- [ ] Yakuniy natija: toza Git tarixi, o‘tgan tekshiruvlar va merge qilingan PR.

---

# 1-bosqich — Computer Science, algoritmlar va tizim poydevori

## 3-hafta — Algoritmik fikrlash va Big O

### 13-kun — Algoritm va muammoni yechish usuli

- [ ] Input, output, constraint va edge case’larni ajratish.
- [ ] Muammoni kichik bosqichlarga bo‘lish va pseudocode yozish.
- [ ] Brute-force yechimdan yaxshiroq yechimga o‘tish.
- [ ] Amaliyot: 8 ta oddiy masalani koddan oldin qog‘ozda yechish.
- [ ] Natija: yechimni kodlashdan oldin tushuntira olish.

### 14-kun — Big O va murakkablik

- [ ] Time complexity va space complexity.
- [ ] `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n²)`.
- [ ] Best, average va worst case.
- [ ] Amaliyot: 10 ta kod bo‘lagining murakkabligini aniqlash.
- [ ] Natija: ikki yechim orasidan samaralisini asoslab tanlash.

### 15-kun — Array va string algoritmlari

- [ ] Traversal, indexing, prefix sum va frequency counting.
- [ ] Two pointers va sliding window asoslari.
- [ ] Amaliyot: duplicate, palindrome, anagram, max subarray masalalari.
- [ ] Test: bo‘sh, bitta elementli va katta inputlar.
- [ ] Natija: kamida 8 ta masala.

### 16-kun — Hash map va set algoritmlari

- [ ] Hashing, collision va average `O(1)` lookup.
- [ ] Frequency map va membership checking.
- [ ] Amaliyot: Two Sum, first unique, grouping va intersection.
- [ ] Xotira evaziga tezlik olish trade-off’i.
- [ ] Natija: nested loop’ni hash map bilan optimallashtirish.

### 17-kun — Sorting va binary search

- [ ] Bubble/selection/insertion sort’ni tushunish.
- [ ] Merge sort va quicksort sezgisi.
- [ ] Binary search sharti va invariant.
- [ ] Amaliyot: binary search’ni noldan yozish va 6 ta variant masala.
- [ ] Natija: qachon built-in sort ishlatishni bilish.

### 18-kun — Algoritm nazorati

- [ ] 90 daqiqada 5 ta masala yechish.
- [ ] Har yechim uchun Big O yozish.
- [ ] Kamida bitta yechimni optimallashtirish.
- [ ] Test case’larni avtomatlashtirish.
- [ ] Xato va yechimlarni `algorithm-log.md`ga yozish.

## 4-hafta — Asosiy data structure’lar

### 19-kun — Stack va Queue

- [ ] LIFO va FIFO modeli.
- [ ] Stack/queue operatsiyalari va murakkabligi.
- [ ] Amaliyot: bracket validator, undo tarixi va task queue.
- [ ] `deque` ishlatish sababi.
- [ ] Natija: real backend misollarini ayta olish.

### 20-kun — Linked List

- [ ] Node, pointer/reference, head va tail.
- [ ] Singly va doubly linked list.
- [ ] Insert/delete trade-off’i.
- [ ] Amaliyot: linked list’ni noldan yozish va reverse qilish.
- [ ] Natija: array bilan farqini tushuntirish.

### 21-kun — Tree va Binary Search Tree

- [ ] Root, child, leaf, depth va height.
- [ ] DFS preorder/inorder/postorder.
- [ ] Recursive va iterative traversal.
- [ ] Amaliyot: BST insert, search va traversal.
- [ ] Natija: balanced tree nima uchun kerakligini tushunish.

### 22-kun — Heap va Priority Queue

- [ ] Min-heap va max-heap.
- [ ] Push/pop murakkabligi.
- [ ] Top-k va scheduling vazifalari.
- [ ] Amaliyot: priority task scheduler.
- [ ] Natija: oddiy queue va priority queue farqi.

### 23-kun — Graph asoslari

- [ ] Vertex, edge, directed/undirected va weighted graph.
- [ ] Adjacency list va matrix.
- [ ] BFS va DFS.
- [ ] Amaliyot: bog‘lanish va eng qisqa qadam masalalari.
- [ ] Natija: cycle va visited set vazifasini tushunish.

### 24-kun — DSA mini-loyihasi

- [ ] Dependency graph asosida task tartiblash.
- [ ] Queue, graph va hash map ishlatish.
- [ ] Cycle aniqlash va tushunarli xato qaytarish.
- [ ] Unit test va Big O tahlili.
- [ ] README’da tanlangan strukturalarni asoslash.

## 5-hafta — Operating System, Linux va Bash

### 25-kun — Operating System asoslari

- [ ] Kernel, user space, process va thread.
- [ ] CPU scheduling, context switch va system call.
- [ ] Virtual memory, stack va heap.
- [ ] Amaliyot: process va memory holatini kuzatish.
- [ ] Natija: dastur OS bilan qanday ishlashini tushuntirish.

### 26-kun — Linux filesystem va permission

- [ ] `/`, `/home`, `/etc`, `/var`, `/tmp`, `/proc` vazifasi.
- [ ] Owner, group, read/write/execute.
- [ ] `chmod`, `chown`, `sudo` va least privilege.
- [ ] Amaliyot: servis uchun alohida user va papka permission’i.
- [ ] Natija: permission denied muammosini tekshirish.

### 27-kun — Process va service boshqaruvi

- [ ] `ps`, `top`, `htop`, `kill`, signal va exit code.
- [ ] Foreground/background process.
- [ ] `systemd`, service, start/stop/status va journal.
- [ ] Amaliyot: Python API’ni service sifatida ishga tushirish.
- [ ] Natija: yiqilgan service sababini logdan topish.

### 28-kun — Bash scripting

- [ ] Variable, argument, condition, loop va function.
- [ ] Pipe, redirection va command substitution.
- [ ] Exit code va `set -euo pipefail` tushunchasi.
- [ ] Amaliyot: setup, test va backup scriptlari.
- [ ] Natija: takroriy terminal ishini avtomatlashtirish.

### 29-kun — Log va disk diagnostikasi

- [ ] `grep`, `awk`, `sed`, `sort`, `uniq`, `cut`, `tail`.
- [ ] `df`, `du`, inode va disk to‘lishi.
- [ ] Log rotation tushunchasi.
- [ ] Amaliyot: katta logdan xato statistikasi chiqarish.
- [ ] Natija: disk va log muammosini aniqlash.

### 30-kun — Linux server mini-laboratoriyasi

- [ ] Lokal VM/container’da Linux server tayyorlash.
- [ ] User, permission, service va firewall sozlash.
- [ ] Python servisni ishga tushirish.
- [ ] Log va restart siyosatini tekshirish.
- [ ] Runbook: o‘rnatish, tekshirish va tiklash qadamlari.

## 6-hafta — Networking va internet poydevori

### 31-kun — OSI, TCP/IP va paket yo‘li

- [ ] Layer, frame, packet, segment va application data.
- [ ] MAC, IP, port va socket farqi.
- [ ] Switch, router, gateway va firewall vazifasi.
- [ ] Amaliyot: browser so‘rovi yo‘lini diagrammada ko‘rsatish.
- [ ] Natija: Layer 2–7 vazifalarini ajratish.

### 32-kun — IP, subnet va routing

- [ ] IPv4, private/public IP va CIDR.
- [ ] Subnet mask, network va broadcast address.
- [ ] Default route va NAT.
- [ ] Amaliyot: `/24`, `/27` va `/28` subnet hisoblash.
- [ ] Natija: server qaysi gateway’ga yuborishini tushuntirish.

### 33-kun — DNS, DHCP va ARP

- [ ] Domain’dan IP’ga DNS resolution.
- [ ] DHCP lease jarayoni.
- [ ] ARP orqali local MAC topish.
- [ ] `dig/nslookup`, `ipconfig/ifconfig/ip`, `arp` ishlatish.
- [ ] Natija: DNS va internet yo‘qligi farqini diagnostika qilish.

### 34-kun — TCP, UDP va TLS

- [ ] TCP handshake, reliability va connection.
- [ ] UDP xususiyati va qo‘llanishi.
- [ ] TLS certificate va HTTPS.
- [ ] `curl -v`, `ping`, `traceroute`, `nc` orqali tekshirish.
- [ ] Natija: timeout va connection refused farqini aytish.

### 35-kun — Reverse proxy va load balancer poydevori

- [ ] Forward/reverse proxy farqi.
- [ ] Load balancing va health check.
- [ ] TLS termination va gateway.
- [ ] Amaliyot: Nginx orqali lokal FastAPI’ga proxy qilish.
- [ ] Natija: client nima uchun backend portini ko‘rmasligini tushunish.

### 36-kun — Networking diagnostika laboratoriyasi

- [ ] DNS, port, route va firewall muammolarini ataylab yaratish.
- [ ] Har muammoni qatlam bo‘yicha tekshirish.
- [ ] `curl`, `ss/lsof`, `traceroute`, `dig` va loglardan foydalanish.
- [ ] Diagnostika qaror daraxtini yozish.
- [ ] Natija: “ishlamayapti”ni aniq ildiz sababga aylantirish.

---

# 2-bosqich — Python poydevori

## 7-hafta — Sintaksis, o‘zgaruvchi va boshqaruv oqimi

### 37-kun — Muhitni tayyorlash va birinchi dastur

- [ ] Python, VS Code, terminal va Git vazifasini tushunish.
- [ ] `python --version`, `pwd`, `ls`, `cd`, `mkdir` buyruqlarini ishlatish.
- [ ] `.py` fayl yaratish va terminaldan ishga tushirish.
- [ ] `print()`, comment va oddiy xatolarni o‘rganish.
- [ ] Amaliyot: ism, maqsad va o‘qish rejasini chiqaradigan dastur.
- [ ] Natija: `python-basics/day01.py` va birinchi Git commit.

### 38-kun — O‘zgaruvchilar va ma’lumot turlari

- [ ] `int`, `float`, `str`, `bool`, `None` turlarini o‘rganish.
- [ ] Assignment, qayta qiymat berish va nomlash qoidalari.
- [ ] `type()`, type conversion va foydalanuvchidan `input()` olish.
- [ ] Amaliyot: yosh kalkulyatori, valyuta konvertori va BMI kalkulyatori.
- [ ] Tekshiruv: noto‘g‘ri input kelganda nima bo‘lishini tushuntirish.

### 39-kun — Operatorlar va ifodalar

- [ ] Arifmetik, taqqoslash va mantiqiy operatorlar.
- [ ] `==` va `is` farqining boshlang‘ich tushunchasi.
- [ ] Operator precedence va qavsdan foydalanish.
- [ ] Amaliyot: chegirma, foiz va o‘rtacha baho kalkulyatori.
- [ ] Natija: kamida 10 ta kichik masala.

### 40-kun — Shart operatorlari

- [ ] `if`, `elif`, `else`, nested condition.
- [ ] Truthy va falsy qiymatlar.
- [ ] Guard clause fikrini tushunish.
- [ ] Amaliyot: login tekshiruvi, baholash tizimi, kabisa yili.
- [ ] Test: har bir shart uchun alohida kirish qiymati berish.

### 41-kun — Sikllar

- [ ] `for`, `while`, `range()`, `break`, `continue`, `pass`.
- [ ] Cheksiz sikl sabablarini aniqlash.
- [ ] Nested loop va hisoblagichlardan foydalanish.
- [ ] Amaliyot: ko‘paytirish jadvali, son topish o‘yini, FizzBuzz.
- [ ] Natija: sikl ishlashini qadam-baqadam izohlash.

### 42-kun — 1-hafta nazorati

- [ ] 20 ta sintaksis masalasini mustaqil yechish.
- [ ] Mini-loyiha: terminalda ishlaydigan oddiy viktorina.
- [ ] Input, shart, sikl va ball hisoblashni birlashtirish.
- [ ] Kamida 5 xil holat bilan sinash.
- [ ] `README.md` ichida ishga tushirish yo‘riqnomasini yozish.

## 8-hafta — Collections va matn bilan ishlash

### 43-kun — String

- [ ] Index, slicing, immutability va string metodlari.
- [ ] `strip`, `split`, `join`, `replace`, `find`, `lower`, `upper`.
- [ ] f-string va formatlash.
- [ ] Amaliyot: matn tozalash, so‘z sanash, palindrome tekshirish.
- [ ] Natija: foydalanuvchi matnini tahlil qiladigan dastur.

### 44-kun — List

- [ ] List yaratish, index, slicing va mutable tushunchasi.
- [ ] `append`, `extend`, `insert`, `remove`, `pop`, `sort`.
- [ ] List ichida qidirish va aylanish.
- [ ] Amaliyot: xaridlar ro‘yxati va talabalar ballari.
- [ ] Tekshiruv: list nusxasi va bir obyektga ikki reference farqi.

### 45-kun — Tuple va Set

- [ ] Tuple immutability va unpacking.
- [ ] Set uniqueness, union, intersection va difference.
- [ ] Qachon list, tuple yoki set tanlashni tushunish.
- [ ] Amaliyot: takrorlangan email va so‘zlarni olib tashlash.
- [ ] Natija: ikki guruhdagi umumiy talabalarni aniqlash.

### 46-kun — Dictionary

- [ ] Key-value modeli, key talablari va dictionary metodlari.
- [ ] `get`, `items`, `keys`, `values`, `update`, `pop`.
- [ ] Nested dictionary va xavfsiz qiymat olish.
- [ ] Amaliyot: kontaktlar kitobi va mahsulot inventari.
- [ ] Natija: CRUD amallarini dictionary bilan bajarish.

### 47-kun — Comprehension va collections kombinatsiyasi

- [ ] List, set va dictionary comprehension.
- [ ] Shartli comprehension va nested ma’lumotlar.
- [ ] O‘qilishi qiyin comprehension’ni oddiy siklga ajratish.
- [ ] Amaliyot: baholarni filtrlash, so‘z chastotasi, jadvalni o‘zgartirish.
- [ ] Tekshiruv: readability yomonlashsa comprehension ishlatmaslik.

### 48-kun — 2-hafta loyihasi

- [ ] Mini-loyiha: terminal kontaktlar kitobi.
- [ ] Kontakt qo‘shish, qidirish, yangilash va o‘chirish.
- [ ] Takroriy telefon raqamlarini bloklash.
- [ ] Ma’lumotni vaqtincha list/dictionary’da saqlash.
- [ ] Kamida 10 ta test ssenariysi yozish.

## 9-hafta — Funksiyalar va kodni tashkil qilish

### 49-kun — Funksiya asoslari

- [ ] `def`, parametr, argument va `return`.
- [ ] Funksiya faqat bitta vazifani bajarishi tamoyili.
- [ ] Docstring va aniq nomlash.
- [ ] Amaliyot: oldingi kalkulyatorlarni funksiyalarga ajratish.
- [ ] Natija: takroriy kodni kamaytirish.

### 50-kun — Argumentlarning turlari

- [ ] Positional, keyword va default argumentlar.
- [ ] `*args` va `**kwargs`.
- [ ] Mutable default argument muammosi.
- [ ] Amaliyot: moslashuvchan hisobot generatori.
- [ ] Tekshiruv: noto‘g‘ri argumentlarda paydo bo‘ladigan xatolar.

### 51-kun — Scope va reference

- [ ] Local, enclosing, global va built-in scope.
- [ ] LEGB qoidasi.
- [ ] Mutable obyektni funksiyaga uzatish oqibatlari.
- [ ] Amaliyot: global holatsiz dastur yozish.
- [ ] Natija: side effect’larni aniqlash.

### 52-kun — Lambda, map, filter va sorted

- [ ] Lambda’ning maqsadi va cheklovi.
- [ ] `map`, `filter`, `sorted(key=...)`.
- [ ] Oddiy sikl bilan funksional uslubni taqqoslash.
- [ ] Amaliyot: obyektlarni narx, sana va nom bo‘yicha saralash.
- [ ] Tekshiruv: eng o‘qilishi oson yechimni tanlash.

### 53-kun — Rekursiya va algoritmik fikrlash

- [ ] Base case va recursive case.
- [ ] Call stack va recursion limit.
- [ ] Iterativ va rekursiv yechim farqi.
- [ ] Amaliyot: factorial, Fibonacci va nested ma’lumotni ko‘rish.
- [ ] Natija: qayerda rekursiya ishlatmaslikni bilish.

### 54-kun — 3-hafta loyihasi

- [ ] Mini-loyiha: xarajatlar hisoblagichi.
- [ ] Funksiyalar orqali qo‘shish, filtrlash va statistika hisoblash.
- [ ] Kategoriya va sana bo‘yicha hisobot.
- [ ] Kodni `main()` funksiyasi orqali ishga tushirish.
- [ ] Qo‘lda test jadvali va README yozish.

## 10-hafta — Fayl, JSON, xatolar, modul va OOP

### 55-kun — Fayllar va pathlib

- [ ] Text faylni ochish, o‘qish, yozish va append qilish.
- [ ] `with` context manager vazifasi.
- [ ] `pathlib.Path` bilan platformadan mustaqil path yaratish.
- [ ] Amaliyot: log fayl tahlili va hisobot yaratish.
- [ ] Tekshiruv: fayl topilmasa to‘g‘ri javob qaytarish.

### 56-kun — JSON va serialization

- [ ] Python obyektlari va JSON turlari mosligi.
- [ ] `json.load`, `json.dump`, `loads`, `dumps`.
- [ ] Encoding va `ensure_ascii=False`.
- [ ] Amaliyot: kontaktlar kitobini JSON’da doimiy saqlash.
- [ ] Natija: buzilgan JSON holatini aniqlash.

### 57-kun — Exception handling

- [ ] Syntax error, runtime error va logical error farqi.
- [ ] `try`, `except`, `else`, `finally`, `raise`.
- [ ] Aniq exception ushlash va xatoni yashirmaslik.
- [ ] Custom exception yaratish.
- [ ] Amaliyot: ishonchli fayl va input validator.

### 58-kun — Modules, packages va virtual environment

- [ ] `import`, modul qidirish va `__name__ == "__main__"`.
- [ ] Paket papkasi va `__init__.py`.
- [ ] `venv`, `pip`, dependency va `requirements.txt`.
- [ ] Amaliyot: oldingi loyihani modullarga ajratish.
- [ ] Natija: toza muhitda loyihani qayta ishga tushirish.

### 59-kun — OOP asoslari

- [ ] Class, object, attribute, method va constructor.
- [ ] Instance va class attribute.
- [ ] Encapsulation, inheritance va composition.
- [ ] `__str__`, `__repr__` va property.
- [ ] Amaliyot: `User`, `Transaction`, `Account` klasslari.

### 60-kun — Python poydevori yakuniy loyiha

- [ ] CLI Task Manager yaratish.
- [ ] Task qo‘shish, ko‘rish, yangilash, tugatish va o‘chirish.
- [ ] JSON faylga saqlash va qayta yuklash.
- [ ] OOP, exception, modul va funksiyalardan foydalanish.
- [ ] Kamida 15 ta test ssenariysi va to‘liq README.

---

# 3-bosqich — Advanced Python

## 11-hafta — Pythonning chuqur mexanizmlari

### 61-kun — Type hints va dataclass

- [ ] Built-in type hint, `Optional`, `Union`, collection generic’lari.
- [ ] Funksiya kirish-chiqishini tiplash.
- [ ] `dataclass` va oddiy class farqi.
- [ ] Amaliyot: Task Manager modellarini tiplash.
- [ ] Natija: type checker ko‘rsatgan muammolarni tuzatish.

### 62-kun — Iterator va generator

- [ ] Iterable, iterator, `iter()` va `next()`.
- [ ] `yield` va lazy evaluation.
- [ ] Generator expression va xotira samaradorligi.
- [ ] Amaliyot: katta log faylni qatorma-qator qayta ishlash.
- [ ] Tekshiruv: list va generator xotirasini taqqoslash.

### 63-kun — Decorator

- [ ] Funksiya obyekt ekanini tushunish.
- [ ] Closure va oddiy decorator.
- [ ] Argument qabul qiluvchi decorator va `functools.wraps`.
- [ ] Amaliyot: timing, logging va authorization decoratorlari.
- [ ] Natija: decorator bajarilish tartibini tushuntirish.

### 64-kun — Context manager

- [ ] `with` protokoli, `__enter__`, `__exit__`.
- [ ] `contextlib.contextmanager`.
- [ ] Resurslarni xatoda ham yopish.
- [ ] Amaliyot: timer va vaqtinchalik fayl context manageri.
- [ ] Natija: database connection uchun model yaratish.

### 65-kun — Memory management va GIL

- [ ] Reference, identity, mutability va garbage collection.
- [ ] Reference counting va cyclic garbage.
- [ ] Shallow copy va deep copy.
- [ ] CPython GIL nimani cheklashi va nimani cheklamasligi.
- [ ] Amaliyot: obyekt identity va memory tajribalari.

### 66-kun — Advanced Python nazorati

- [ ] Generator pipeline yaratish.
- [ ] Decorator orqali execution time o‘lchash.
- [ ] Context manager orqali resursni boshqarish.
- [ ] Typed model va custom exception ishlatish.
- [ ] Kod review checklist bilan o‘z kodingizni tekshirish.

## 12-hafta — AsyncIO, thread va process

### 67-kun — Concurrency asoslari

- [ ] Sequential, concurrent va parallel bajarilish farqi.
- [ ] CPU-bound va I/O-bound vazifalarni ajratish.
- [ ] Process, thread, coroutine tushunchalari.
- [ ] Amaliyot: uch usulni chizma va kichik tajriba bilan solishtirish.
- [ ] Natija: vazifaga mos yondashuvni tanlash jadvali.

### 68-kun — AsyncIO asoslari

- [ ] Event loop, coroutine, `async def`, `await`.
- [ ] `asyncio.run()` va `asyncio.sleep()`.
- [ ] Blocking kod event loop’ga qanday ta’sir qilishini ko‘rish.
- [ ] Amaliyot: bir nechta soxta API so‘rovini parallel kutish.
- [ ] Tekshiruv: sequential va async vaqtini o‘lchash.

### 69-kun — Async task boshqaruvi

- [ ] `create_task`, `gather`, timeout va cancellation.
- [ ] Exception’larning tasklar orasida tarqalishi.
- [ ] Semaphore bilan concurrency cheklash.
- [ ] Amaliyot: 100 ta vazifani bir vaqtda xavfsiz boshqarish.
- [ ] Natija: rate limitga mos async worker.

### 70-kun — Threading

- [ ] Thread lifecycle va shared state.
- [ ] Race condition, Lock va thread safety.
- [ ] `ThreadPoolExecutor`.
- [ ] Amaliyot: blocking I/O vazifalarini thread pool’da bajarish.
- [ ] Tekshiruv: lock ishlatilmagan va ishlatilgan natijani solishtirish.

### 71-kun — Multiprocessing

- [ ] Alohida process va xotira modeli.
- [ ] `ProcessPoolExecutor`, serialization va process overhead.
- [ ] CPU-heavy hisobni bir nechta yadroga bo‘lish.
- [ ] Amaliyot: katta sonlar ustida hisoblash benchmarki.
- [ ] Natija: thread, process va asyncio tanlovini asoslash.

### 72-kun — Concurrency mini-loyihasi

- [ ] Bir nechta URL’dan ma’lumot yig‘uvchi async dastur.
- [ ] Concurrency limit, timeout, retry va error logging.
- [ ] Natijani JSON faylga saqlash.
- [ ] Sequential versiya bilan benchmark qilish.
- [ ] README’da arxitektura va natijalarni yozish.

## 13-hafta — Test, logging, profiling va packaging

### 73-kun — Pytest asoslari

- [ ] Test anatomy: arrange, act, assert.
- [ ] Test discovery, fixture va parametrization.
- [ ] Happy path, edge case va failure case.
- [ ] Amaliyot: Task Manager uchun unit testlar.
- [ ] Natija: muhim biznes mantiqini test bilan himoyalash.

### 74-kun — Mock va integration test

- [ ] Unit va integration test farqi.
- [ ] Dependency’ni mock qilish.
- [ ] Fayl, vaqt va tashqi API’ni testlash.
- [ ] Amaliyot: async client’ni soxta javob bilan tekshirish.
- [ ] Natija: takrorlanuvchi va mustaqil testlar.

### 75-kun — Logging va debugging

- [ ] Log level, formatter, handler va structured logging.
- [ ] `print` va logging farqi.
- [ ] Breakpoint, stack trace va debugger ishlatish.
- [ ] Amaliyot: xatoli dastur sababini bosqichma-bosqich topish.
- [ ] Natija: maxfiy ma’lumot yozmaydigan log tizimi.

### 76-kun — Profiling va benchmarking

- [ ] Taxmin bilan emas, o‘lchov bilan optimallashtirish.
- [ ] `timeit`, `cProfile` va memory o‘lchash tushunchasi.
- [ ] Hotspot topish va algoritmni yaxshilash.
- [ ] Amaliyot: sekin funksiyaning oldin-keyin natijasini solishtirish.
- [ ] Natija: profiling hisoboti.

### 77-kun — Packaging

- [ ] `pyproject.toml`, package metadata va dependency guruhlari.
- [ ] `src` layout, version va entry point.
- [ ] Wheel va source distribution tushunchasi.
- [ ] Amaliyot: CLI loyihani install qilinadigan paketga aylantirish.
- [ ] Tekshiruv: yangi virtual muhitda o‘rnatib ishlatish.

### 78-kun — Advanced Python yakuniy loyiha

- [ ] Paketlangan async data collector yaratish.
- [ ] Type hints, logging, retry, timeout va config ishlatish.
- [ ] Unit va integration test yozish.
- [ ] Profiling qilib kamida bitta real optimizatsiya kiritish.
- [ ] CI uchun tayyor buyruqlar va README yozish.

---

# 4-bosqich — Backend va ma’lumotlar bazasi

## 14-hafta — Internet, HTTP va FastAPI

### 79-kun — Tarmoq va HTTP asoslari

- [ ] Client-server, IP, port, DNS, TCP va TLS vazifasi.
- [ ] URL tarkibi, request va response.
- [ ] HTTP method, header, body va status code.
- [ ] Amaliyot: browser DevTools va `curl` bilan so‘rov yuborish.
- [ ] Natija: bitta so‘rovning to‘liq yo‘lini tushuntirish.

### 80-kun — REST API dizayni

- [ ] Resource, endpoint va representation.
- [ ] CRUD va HTTP method mosligi.
- [ ] Idempotency, pagination, filtering va sorting.
- [ ] Amaliyot: Task API endpointlarini qog‘ozda loyihalash.
- [ ] Natija: request/response va error formatlari.

### 81-kun — FastAPI boshlanishi

- [ ] Ilova yaratish, serverni ishga tushirish va route.
- [ ] Path, query va body parameterlar.
- [ ] Swagger/OpenAPI’dan foydalanish.
- [ ] Amaliyot: xotirada ishlaydigan CRUD API.
- [ ] Natija: barcha endpointlarni qo‘lda tekshirish.

### 82-kun — Pydantic validation

- [ ] Schema, type coercion va validation error.
- [ ] Request va response modelni ajratish.
- [ ] Optional field, constraint va custom validator.
- [ ] Amaliyot: noto‘g‘ri ma’lumotni bloklaydigan API.
- [ ] Natija: maxfiy maydonni response’dan olib tashlash.

### 83-kun — Dependency injection va error handling

- [ ] FastAPI dependency tizimi.
- [ ] Reusable validation va service dependency.
- [ ] `HTTPException` va global exception handler.
- [ ] Amaliyot: yagona error response formatini yaratish.
- [ ] Natija: route ichidagi ortiqcha mantiqni ajratish.

### 84-kun — FastAPI mini-loyihasi

- [ ] Notes API yaratish.
- [ ] CRUD, validation, pagination va filtering.
- [ ] Router, schema va service qatlamlariga ajratish.
- [ ] API test client bilan test yozish.
- [ ] OpenAPI orqali barcha endpointlarni sinash.

## 15-hafta — SQL va PostgreSQL

### 85-kun — Relational database asoslari

- [ ] Table, row, column, primary key va foreign key.
- [ ] Relational va NoSQL bazalar farqi.
- [ ] PostgreSQL’ni Docker orqali ishga tushirish.
- [ ] Amaliyot: database va jadval yaratish.
- [ ] Natija: terminal client orqali ulanish.

### 86-kun — SQL CRUD

- [ ] `SELECT`, `INSERT`, `UPDATE`, `DELETE`.
- [ ] `WHERE`, `ORDER BY`, `LIMIT`, `OFFSET`.
- [ ] `NULL`, constraint va default qiymat.
- [ ] Amaliyot: foydalanuvchi va task ma’lumotlari.
- [ ] Tekshiruv: xavfli `UPDATE` va `DELETE`dan saqlanish.

### 87-kun — JOIN va relationship

- [ ] One-to-one, one-to-many va many-to-many.
- [ ] `INNER JOIN` va `LEFT JOIN`.
- [ ] Aggregation, `GROUP BY` va `HAVING`.
- [ ] Amaliyot: user, project, task va tag sxemasi.
- [ ] Natija: murakkab hisobot query’lari.

### 88-kun — Normalization va transaction

- [ ] 1NF, 2NF va 3NF maqsadi.
- [ ] ACID va transaction chegarasi.
- [ ] Commit, rollback va isolation tushunchasi.
- [ ] Amaliyot: pul o‘tkazish operatsiyasini transaction qilish.
- [ ] Natija: yarim bajarilgan operatsiyani oldini olish.

### 89-kun — Index va query optimization

- [ ] Indexning foydasi va yozishga xarajati.
- [ ] Composite va unique index.
- [ ] `EXPLAIN` va query plan tushunchasi.
- [ ] Amaliyot: katta jadvalda index oldin-keyin solishtirish.
- [ ] Natija: keraksiz index yaratmaslikni tushunish.

### 90-kun — SQL loyiha

- [ ] AI Coach uchun database schema loyihalash.
- [ ] User, conversation, message va usage jadvallari.
- [ ] Foreign key, constraint va indexlar.
- [ ] Seed data va 10 ta foydali query.
- [ ] ER diagram va qarorlar izohini yozish.

## 16-hafta — ORM, migration va arxitektura

### 91-kun — SQLAlchemy asoslari

- [ ] Engine, session, model va mapping.
- [ ] ORM obyekt lifecycle.
- [ ] CRUD operatsiyalarini session orqali bajarish.
- [ ] Amaliyot: FastAPI’ni PostgreSQL bilan ulash.
- [ ] Natija: request uchun alohida session.

### 92-kun — SQLAlchemy relationship va async

- [ ] Relationship va loading strategiyalari.
- [ ] N+1 query muammosi.
- [ ] Async engine va async session.
- [ ] Amaliyot: user-task relationship endpointlari.
- [ ] Natija: query sonini log orqali tekshirish.

### 93-kun — Alembic migration

- [ ] Schema o‘zgarishini versiyalash.
- [ ] Migration yaratish, ko‘rish, apply va rollback.
- [ ] Data migration va schema migration farqi.
- [ ] Amaliyot: yangi ustun va index qo‘shish.
- [ ] Natija: bo‘sh bazani migration orqali tiklash.

### 94-kun — Layered architecture

- [ ] Router, schema, service, repository va model vazifalari.
- [ ] Business logic’ni endpointdan ajratish.
- [ ] Dependency inversion’ning amaliy ma’nosi.
- [ ] Amaliyot: Notes API’ni qatlamlarga ajratish.
- [ ] Natija: service’ni databasesiz unit test qilish.

### 95-kun — Config va environment

- [ ] Environment variable va `.env`.
- [ ] Development, test va production config.
- [ ] Secret’ni Git’ga yubormaslik.
- [ ] Amaliyot: typed settings va config validation.
- [ ] Natija: test database bilan xavfsiz ishga tushish.

### 96-kun — Database-backed API nazorati

- [ ] PostgreSQL + FastAPI CRUD ilovasini yakunlash.
- [ ] Migration, repository, service va schema qatlamlari.
- [ ] Filtering, sorting va pagination.
- [ ] Integration test uchun alohida database.
- [ ] README va API misollarini yozish.

## 17-hafta — Authentication, security va cache

### 97-kun — Authentication va password security

- [ ] Authentication va authorization farqi.
- [ ] Password hashing, salt va plain password saqlamaslik.
- [ ] Register va login flow.
- [ ] Amaliyot: xavfsiz user registration.
- [ ] Natija: response’da password chiqmasligini tekshirish.

### 98-kun — JWT va tokenlar

- [ ] Access token, refresh token va expiration.
- [ ] JWT tarkibi va signature maqsadi.
- [ ] Tokenni yaratish va tekshirish.
- [ ] Amaliyot: protected endpointlar.
- [ ] Natija: muddati tugagan va buzilgan token testlari.

### 99-kun — Authorization va OAuth2

- [ ] Role-based va ownership-based access.
- [ ] OAuth2 flow haqida asosiy tushuncha.
- [ ] Admin va oddiy user ruxsatlari.
- [ ] Amaliyot: boshqa user resursiga kirishni bloklash.
- [ ] Natija: 401 va 403 farqini to‘g‘ri qo‘llash.

### 100-kun — API security

- [ ] Input validation, SQL injection va XSS haqida tushuncha.
- [ ] CORS, HTTPS, secure headers va secret management.
- [ ] Rate limit va brute-force himoyasi.
- [ ] Amaliyot: security checklist bilan API audit.
- [ ] Natija: loglarda token va password bo‘lmasligi.

### 101-kun — Redis

- [ ] In-memory store, key-value va TTL.
- [ ] Cache-aside pattern va cache invalidation.
- [ ] Session, rate limit va distributed lock tushunchalari.
- [ ] Amaliyot: tez-tez o‘qiladigan endpointni cache qilish.
- [ ] Natija: cache hit/miss’ni o‘lchash.

### 102-kun — Auth mini-loyihasi

- [ ] Register, login, refresh va logout endpointlari.
- [ ] Role va resource ownership.
- [ ] Redis rate limit.
- [ ] Security va integration testlar.
- [ ] Threat modelning sodda hujjatini yozish.

## 18-hafta — Production backend

### 103-kun — Background job

- [ ] Request lifecycle va uzoq vazifani ajratish sababi.
- [ ] Queue, producer, worker va broker.
- [ ] Celery yoki Dramatiq asoslari.
- [ ] Amaliyot: email yoki fayl processing job.
- [ ] Natija: job status endpointi.

### 104-kun — Reliability patternlar

- [ ] Timeout, retry, exponential backoff va jitter.
- [ ] Idempotency va duplicate job muammosi.
- [ ] Circuit breaker tushunchasi.
- [ ] Amaliyot: beqaror tashqi API client.
- [ ] Natija: bir xato butun servisni yiqitmasligi.

### 105-kun — WebSocket va streaming

- [ ] HTTP polling, SSE va WebSocket farqi.
- [ ] Connection lifecycle va disconnect.
- [ ] Amaliyot: real-time job progress.
- [ ] Streaming response’da xatolarni boshqarish.
- [ ] Natija: browser client bilan demo.

### 106-kun — API test strategiyasi

- [ ] Unit, integration, contract va end-to-end test qatlamlari.
- [ ] Test fixture, factory va database cleanup.
- [ ] Async endpointlarni testlash.
- [ ] Amaliyot: auth va CRUD flow end-to-end testi.
- [ ] Natija: muhim flow’lar avtomatik tekshiriladi.

### 107-kun — Performance va scaling

- [ ] Latency, throughput, concurrency va bottleneck.
- [ ] Connection pool va worker soni.
- [ ] Load test tushunchasi.
- [ ] Amaliyot: API’ga yuk berib sekin endpointni topish.
- [ ] Natija: optimizatsiyadan oldin-keyin o‘lchov.

### 108-kun — Backend yakuniy loyiha

- [ ] Production Task/Document API yaratish.
- [ ] Auth, role, PostgreSQL, Redis va background worker.
- [ ] Migration, validation, logging va testlar.
- [ ] Health check, API docs va load test.
- [ ] Arxitektura diagrammasi va to‘liq README.

---

# 5-bosqich — System Design va Backend Security

## 19-hafta — System Design poydevori

### 109-kun — Requirement va capacity estimation

- [ ] Functional va non-functional requirement.
- [ ] User, request, storage va bandwidth taxmini.
- [ ] Latency, availability va consistency maqsadlari.
- [ ] Amaliyot: AI chat tizimi yukini hisoblash.
- [ ] Natija: dizayn qarorini raqam bilan asoslash.

### 110-kun — Scalability va stateless servis

- [ ] Vertical va horizontal scaling.
- [ ] Stateless backend va shared state.
- [ ] Load balancer, session va sticky session.
- [ ] Amaliyot: bitta serverdan ko‘p instance’ga o‘tish dizayni.
- [ ] Natija: qaysi state qayerda saqlanishini belgilash.

### 111-kun — Cache va CDN dizayni

- [ ] Cache-aside, write-through va TTL.
- [ ] Invalidation, stale data va cache stampede.
- [ ] CDN va static asset delivery.
- [ ] Amaliyot: AI response va document metadata cache dizayni.
- [ ] Natija: cache key va invalidation qoidalari.

### 112-kun — Queue va event-driven architecture

- [ ] Message broker, producer, consumer va acknowledgement.
- [ ] At-most-once, at-least-once va duplicate handling.
- [ ] RabbitMQ va Kafka qachon tanlanishi.
- [ ] Amaliyot: document ingestion event flow.
- [ ] Natija: idempotent consumer dizayni.

### 113-kun — Database scaling

- [ ] Replication, read replica, partition va sharding.
- [ ] Connection pool va transaction chegarasi.
- [ ] CAP va consistency trade-off’i.
- [ ] Amaliyot: conversation/message storage dizayni.
- [ ] Natija: avval oddiy, keyin scale strategiyasi.

### 114-kun — System Design mashqi

- [ ] URL shortener yoki chat service dizayni.
- [ ] API, database, cache, queue va storage tanlash.
- [ ] Bottleneck va failure pointlarni topish.
- [ ] Architecture diagram va qarorlar hujjati.
- [ ] 30 daqiqalik og‘zaki system design himoyasi.

## 20-hafta — Security engineering

### 115-kun — Threat modeling va security mindset

- [ ] Asset, actor, attack surface va trust boundary.
- [ ] STRIDE haqida amaliy tushuncha.
- [ ] Risk = ehtimol × zarar.
- [ ] Amaliyot: AI backend threat model.
- [ ] Natija: eng muhim 10 tahdid va himoya.

### 116-kun — OWASP web xavflari

- [ ] Injection, broken access control va security misconfiguration.
- [ ] XSS, CSRF va SSRF tushunchalari.
- [ ] Input validation va output encoding.
- [ ] Amaliyot: zaif endpointlarni topish va tuzatish.
- [ ] Natija: OWASP checklist.

### 117-kun — Authentication security

- [ ] Session, token, cookie va CSRF trade-off’i.
- [ ] MFA, password reset va account lockout.
- [ ] Token rotation, revocation va secure cookie.
- [ ] Amaliyot: auth flow threat analysis.
- [ ] Natija: xavfsiz login/reset dizayni.

### 118-kun — Secret va supply-chain security

- [ ] Secret manager va key rotation.
- [ ] Dependency pinning, vulnerability scan va SBOM.
- [ ] Container image scanning va trusted base image.
- [ ] Amaliyot: repository’dan secret va zaif dependency tekshirish.
- [ ] Natija: CI security gate.

### 119-kun — Database va data security

- [ ] Least privilege database role.
- [ ] Encryption at rest/in transit.
- [ ] PII classification, retention va deletion.
- [ ] Audit log va tamper resistance.
- [ ] Natija: user data lifecycle hujjati.

### 120-kun — Security audit loyihasi

- [ ] Avvalgi backend loyihani threat model qilish.
- [ ] Auth, authorization, input, secret va dependency audit.
- [ ] Kamida 5 zaiflikni tuzatish.
- [ ] Security test va regression test qo‘shish.
- [ ] Audit report va remaining risk yozish.

---

# 6-bosqich — AI uchun matematika va Machine Learning

## 21-hafta — Matematika poydevori

### 121-kun — Algebra va funksiyalar

- [ ] O‘zgaruvchi, tenglama, funksiya, domain va range.
- [ ] Chiziqli, polynomial, exponential va logarithmic funksiya.
- [ ] Grafikni o‘qish va o‘zgarish tezligi.
- [ ] Python’da funksiyalarni hisoblash va chizish.
- [ ] Natija: formulani kodga aylantirish.

### 122-kun — Vektorlar

- [ ] Scalar, vector, dimension va koordinata.
- [ ] Qo‘shish, ayirish, scalar multiplication.
- [ ] Dot product, norm va cosine similarity.
- [ ] Amaliyot: embedding o‘xshashligini raw Python’da hisoblash.
- [ ] Natija: cosine similarity ma’nosini tushuntirish.

### 123-kun — Matritsalar

- [ ] Matrix shape, transpose va multiplication.
- [ ] Identity matrix va linear transformation sezgisi.
- [ ] NumPy bilan vektorlashtirilgan hisob.
- [ ] Amaliyot: kichik neural layer hisobini qo‘lda bajarish.
- [ ] Natija: shape mismatch xatosini aniqlash.

### 124-kun — Hosila va gradient

- [ ] Limitning sezgisi, derivative va slope.
- [ ] Partial derivative va gradient.
- [ ] Chain rule tushunchasi.
- [ ] Amaliyot: sonli hosila hisoblash.
- [ ] Natija: gradient model o‘qitishda nima qilishini tushuntirish.

### 125-kun — Probability va statistics

- [ ] Event, probability, conditional probability.
- [ ] Mean, median, variance va standard deviation.
- [ ] Distribution va sampling.
- [ ] Amaliyot: dataset statistikasi va outlier tahlili.
- [ ] Natija: o‘rtacha qiymat qachon chalg‘itishini bilish.

### 126-kun — Gradient descent mini-loyihasi

- [ ] Linear regression formulasi.
- [ ] Prediction, error va MSE loss.
- [ ] Gradientlarni raw Python/NumPy bilan hisoblash.
- [ ] Weight’larni iterativ yangilash.
- [ ] Natijani grafik va test bilan tekshirish.

## 22-hafta — Machine Learning asoslari

### 127-kun — ML workflow

- [ ] Feature, label, training va inference.
- [ ] Train, validation va test split.
- [ ] Data leakage va baseline.
- [ ] Amaliyot: kichik dataset uchun ML pipeline rejalash.
- [ ] Natija: muammoni classification yoki regression deb ajratish.

### 128-kun — NumPy va Pandas

- [ ] Array shape, indexing, broadcasting va vectorization.
- [ ] DataFrame, selection, filter, groupby va merge.
- [ ] Missing value va duplicate’lar.
- [ ] Amaliyot: haqiqiy CSV datasetni tozalash.
- [ ] Natija: qayta ishlanadigan data pipeline.

### 129-kun — Regression

- [ ] Linear regression va model koeffitsiyentlari.
- [ ] MAE, MSE va RMSE.
- [ ] Underfitting va overfitting.
- [ ] Amaliyot: scikit-learn bilan narx bashorati.
- [ ] Natija: baseline bilan taqqoslash.

### 130-kun — Classification

- [ ] Logistic regression va probability output.
- [ ] Confusion matrix, precision, recall va F1.
- [ ] Class imbalance va threshold.
- [ ] Amaliyot: spam yoki churn klassifikatsiyasi.
- [ ] Natija: biznesga mos metrikani tanlash.

### 131-kun — Tree va ensemble

- [ ] Decision tree, split va feature importance.
- [ ] Random forest va boosting sezgisi.
- [ ] Hyperparameter va cross-validation.
- [ ] Amaliyot: bir nechta modelni bir xil pipeline’da solishtirish.
- [ ] Natija: eng yaxshi modelni asoslab tanlash.

### 132-kun — ML loyiha

- [ ] Datasetni tozalash va EDA.
- [ ] Baseline va kamida ikki model.
- [ ] Metrika, xato tahlili va model tanlash.
- [ ] Modelni faylga saqlash.
- [ ] Natija va cheklovlarni README’da yozish.

## 23-hafta — ML modelni backendga chiqarish

### 133-kun — Feature engineering va pipeline

- [ ] Numeric va categorical feature’lar.
- [ ] Scaling, encoding va pipeline.
- [ ] Training-serving skew muammosi.
- [ ] Amaliyot: preprocessing va modelni bitta pipeline qilish.
- [ ] Natija: yangi ma’lumotda bir xil transformatsiya.

### 134-kun — Model serialization

- [ ] Model artifact va version.
- [ ] Serialization xavfi va moslik.
- [ ] Model metadata va reproducibility.
- [ ] Amaliyot: modelni yuklab prediction qilish.
- [ ] Natija: input schema va model version javobi.

### 135-kun — ML inference API

- [ ] Prediction endpoint va Pydantic schema.
- [ ] Modelni startup’da bir marta yuklash.
- [ ] Batch prediction va validation.
- [ ] Amaliyot: oldingi model uchun FastAPI servis.
- [ ] Natija: unit va integration testlar.

### 136-kun — ML monitoring

- [ ] Input drift, concept drift va model performance.
- [ ] Prediction log va feedback.
- [ ] Latency va error monitoring.
- [ ] Amaliyot: model usage va prediction statistikasini saqlash.
- [ ] Natija: monitoring uchun kerakli signallar ro‘yxati.

### 137-kun — Model servis performance

- [ ] Batch, cache va parallel inference.
- [ ] CPU/GPU tanlovi tushunchasi.
- [ ] Latency va throughput trade-off.
- [ ] Amaliyot: load test va profiling.
- [ ] Natija: bottleneck va scaling rejasi.

### 138-kun — ML backend yakuniy loyiha

- [ ] Versionlangan prediction API.
- [ ] Preprocessing pipeline va model artifact.
- [ ] PostgreSQL’da prediction audit log.
- [ ] Test, monitoring va Docker tayyorgarligi.
- [ ] Model card va API README.

---

# 7-bosqich — Deep Learning va Transformer poydevori

## 24-hafta — Neural network va PyTorch

### 139-kun — Neural network asoslari

- [ ] Neuron, weight, bias va activation.
- [ ] Forward pass va loss.
- [ ] Backpropagation sezgisi.
- [ ] Amaliyot: bitta neuron hisobini qo‘lda yozish.
- [ ] Natija: model qanday o‘rganishini tushuntirish.

### 140-kun — PyTorch tensor va autograd

- [ ] Tensor, shape, dtype va device.
- [ ] Tensor operation va broadcasting.
- [ ] Computational graph va gradient.
- [ ] Amaliyot: linear regression’ni PyTorch’da yozish.
- [ ] Natija: gradientni tekshirish.

### 141-kun — Training loop

- [ ] Dataset, DataLoader va batch.
- [ ] Model, loss, optimizer va epoch.
- [ ] Train/eval mode va validation.
- [ ] Amaliyot: to‘liq training loop.
- [ ] Natija: loss grafigi va checkpoint.

### 142-kun — Regularization va optimizatsiya

- [ ] Learning rate, optimizer va scheduler.
- [ ] Dropout, weight decay va early stopping.
- [ ] Overfitting’ni aniqlash.
- [ ] Amaliyot: tajribalarni taqqoslash.
- [ ] Natija: eng yaxshi checkpointni saqlash.

### 143-kun — NLP poydevori

- [ ] Text normalization, vocabulary va token.
- [ ] One-hot, bag-of-words va embedding.
- [ ] Sequence va padding.
- [ ] Amaliyot: kichik text classifier.
- [ ] Natija: unknown token muammosini tushunish.

### 144-kun — PyTorch loyiha

- [ ] Text classification dataset tayyorlash.
- [ ] Model, training, evaluation va checkpoint.
- [ ] Precision, recall va xato tahlili.
- [ ] Inference funksiyasi va test.
- [ ] Tajriba natijalarini hujjatlashtirish.

## 25-hafta — Attention va Transformer

### 145-kun — Sequence model muammosi

- [ ] RNN/LSTM umumiy ishlashi va cheklovlari.
- [ ] Uzoq bog‘liqlik va sequential computation.
- [ ] Attention nima sababdan kerakligi.
- [ ] Amaliyot: sequence representation tajribasi.
- [ ] Natija: RNN va Transformer farqini aytish.

### 146-kun — Self-attention matematikasi

- [ ] Query, Key va Value.
- [ ] Dot-product attention va scaling.
- [ ] Attention weight va weighted sum.
- [ ] Amaliyot: kichik attention’ni NumPy’da noldan yozish.
- [ ] Natija: tensor shape’larini izohlash.

### 147-kun — Transformer block

- [ ] Multi-head attention.
- [ ] Feed-forward layer, residual va layer normalization.
- [ ] Positional encoding.
- [ ] Amaliyot: block ichidagi data flow diagrammasi.
- [ ] Natija: har komponent vazifasini tushuntirish.

### 148-kun — Tokenizer

- [ ] Character, word va subword tokenization.
- [ ] BPE sezgisi, vocabulary va special tokenlar.
- [ ] Encode/decode va token count.
- [ ] Amaliyot: sodda tokenizer yaratish.
- [ ] Natija: token xarajati nimaga o‘zgarishini tushunish.

### 149-kun — Language model

- [ ] Next-token prediction.
- [ ] Logit, softmax va probability.
- [ ] Temperature, top-k va top-p.
- [ ] Amaliyot: kichik sampling funksiyasi.
- [ ] Natija: deterministik va kreativ output farqi.

### 150-kun — Mini Transformer loyihasi

- [ ] Kichik matn dataset tayyorlash.
- [ ] Tokenizer va minimal language model.
- [ ] Training loop va text generation.
- [ ] Cheklov, xarajat va natijalarni tahlil qilish.
- [ ] README’da LLM bilan farqini tushuntirish.

---

# 8-bosqich — LLM Engineering va RAG

## 26-hafta — LLM API backend

### 151-kun — LLM asosiy tushunchalari

- [ ] Token, context window, prompt va completion.
- [ ] Hallucination, nondeterminism va knowledge cutoff.
- [ ] System, user va assistant xabarlari.
- [ ] Amaliyot: bir vazifa uchun turli promptlarni solishtirish.
- [ ] Natija: LLM’ni oddiy database deb qabul qilmaslik.

### 152-kun — Prompt engineering

- [ ] Aniq vazifa, context, constraint va output format.
- [ ] Zero-shot, few-shot va chain decomposition.
- [ ] Prompt injection haqida boshlang‘ich tushuncha.
- [ ] Amaliyot: yomon promptni iterativ yaxshilash.
- [ ] Natija: prompt test jadvali.

### 153-kun — LLM API integratsiyasi

- [ ] API key, client, model va request parameterlari.
- [ ] Async request, timeout va retry.
- [ ] Provider adapter va model fallback.
- [ ] Amaliyot: Azure/DeepSeek’ga mos service interface.
- [ ] Natija: provider’ni biznes mantiqidan ajratish.

### 154-kun — Structured output

- [ ] JSON schema va typed response.
- [ ] Validation va invalid output retry.
- [ ] Natural language o‘rniga barqaror contract.
- [ ] Amaliyot: CV yoki matndan strukturali ma’lumot chiqarish.
- [ ] Natija: barcha output Pydantic orqali tekshiriladi.

### 155-kun — Streaming va usage

- [ ] Token streaming va user experience.
- [ ] Client disconnect va cancellation.
- [ ] Token usage, latency va cost hisoblash.
- [ ] Amaliyot: streaming chat endpoint.
- [ ] Natija: usage’ni user bo‘yicha saqlash.

### 156-kun — LLM backend loyihasi

- [ ] Auth’li chat API.
- [ ] Conversation history va PostgreSQL.
- [ ] Streaming, retry, fallback va usage tracking.
- [ ] Provider mock bilan testlar.
- [ ] Rate limit va xarajat himoyasi.

## 27-hafta — Embedding va RAG

### 157-kun — Embedding va vector search

- [ ] Embedding ma’nosi va dimension.
- [ ] Cosine similarity va nearest neighbor.
- [ ] Semantic search va keyword search farqi.
- [ ] Amaliyot: kichik matnlarni embedding bilan qidirish.
- [ ] Natija: o‘xshashlik threshold tajribasi.

### 158-kun — Document ingestion

- [ ] PDF/DOCX/text yuklash va extraction.
- [ ] Text cleaning va metadata.
- [ ] Chunk size va overlap trade-off.
- [ ] Amaliyot: hujjatni chunklarga ajratish pipeline’i.
- [ ] Natija: har chunk manbasini saqlash.

### 159-kun — Vector database va pgvector

- [ ] Vector column va similarity query.
- [ ] PostgreSQL `pgvector` asoslari.
- [ ] Embedding version va migration.
- [ ] Amaliyot: chunklarni saqlash va top-k qidirish.
- [ ] Natija: user ma’lumotlarini ajratib qidirish.

### 160-kun — RAG pipeline

- [ ] Query embedding, retrieval, context va generation.
- [ ] Context limit va source citation.
- [ ] Javob topilmasa to‘xtash.
- [ ] Amaliyot: manbali savol-javob endpointi.
- [ ] Natija: javobda chunk va document identifikatori.

### 161-kun — Advanced retrieval

- [ ] Hybrid search, metadata filter va reranking.
- [ ] Query rewriting va multi-query.
- [ ] Duplicate context va lost-in-the-middle muammosi.
- [ ] Amaliyot: oddiy va hybrid retrieval’ni solishtirish.
- [ ] Natija: retrieval metrikalari.

### 162-kun — RAG mini-loyihasi

- [ ] Hujjat yuklash, parsing, chunking va embedding.
- [ ] pgvector search va manbali chat.
- [ ] Background ingestion va progress status.
- [ ] Access control va delete flow.
- [ ] Integration test va evaluation savollari.

## 28-hafta — LLM evaluation va security

### 163-kun — Evaluation dataset

- [ ] Golden question-answer to‘plami.
- [ ] Retrieval va generation’ni alohida baholash.
- [ ] Exact, semantic va human evaluation.
- [ ] Amaliyot: 30 ta test savoli yaratish.
- [ ] Natija: har o‘zgarishda ishlaydigan eval script.

### 164-kun — RAG metrikalari

- [ ] Recall@k, precision@k va MRR tushunchasi.
- [ ] Faithfulness va answer relevance.
- [ ] Xato kategoriyalari.
- [ ] Amaliyot: chunk size tajribalarini solishtirish.
- [ ] Natija: qarorni o‘lchov bilan asoslash.

### 165-kun — Prompt va model versioning

- [ ] Prompt template versiyasi.
- [ ] Model/config o‘zgarishini qayd qilish.
- [ ] Regression test va A/B test tushunchasi.
- [ ] Amaliyot: ikki prompt versiyasini eval qilish.
- [ ] Natija: oldingi versiyaga qaytish imkoniyati.

### 166-kun — LLM security

- [ ] Prompt injection va indirect injection.
- [ ] PII, secret va maxfiy hujjat himoyasi.
- [ ] Tool allowlist va output validation.
- [ ] Amaliyot: hujum promptlari bilan RAG test.
- [ ] Natija: threat model va himoya qatlamlari.

### 167-kun — Guardrail va moderation

- [ ] Input/output filter va policy.
- [ ] False positive va false negative trade-off.
- [ ] Human review va audit log.
- [ ] Amaliyot: xavfli so‘rov uchun boshqariladigan javob.
- [ ] Natija: guardrail test suite.

### 168-kun — Production RAG yakuniy loyiha

- [ ] Multi-user Knowledge Base.
- [ ] Auth, permission, ingestion va hybrid retrieval.
- [ ] Source citation, streaming va feedback.
- [ ] Evaluation, security, cost va latency monitoring.
- [ ] Arxitektura, threat model va to‘liq README.

---

# 9-bosqich — AI Agent Engineering

## 29-hafta — Tool calling va agentlar

### 169-kun — Agent modeli

- [ ] Workflow va agent farqi.
- [ ] Model, instruction, tool, state va loop.
- [ ] Agent qachon kerak emasligini aniqlash.
- [ ] Amaliyot: deterministik workflow va agent rejasini solishtirish.
- [ ] Natija: failure mode ro‘yxati.

### 170-kun — Tool/function calling

- [ ] Tool schema, argument validation va result.
- [ ] Model qarori bilan kod bajarilishi orasidagi chegara.
- [ ] Tool error va timeout.
- [ ] Amaliyot: calculator, weather mock va database search tool.
- [ ] Natija: faqat allowlist tool ishlatish.

### 171-kun — Agent loop va state

- [ ] Observe, decide, act va finish loop.
- [ ] Maksimal qadam, budget va stop condition.
- [ ] Conversation state va task state.
- [ ] Amaliyot: framework’siz minimal agent harness.
- [ ] Natija: cheksiz loop’ni bloklash.

### 172-kun — Memory

- [ ] Short-term, long-term va episodic memory.
- [ ] Summary, retrieval va user preference.
- [ ] Noto‘g‘ri memory va privacy xavfi.
- [ ] Amaliyot: userga tegishli izolyatsiyalangan memory.
- [ ] Natija: memory delete va update flow.

### 173-kun — Agent reliability

- [ ] Structured plan va step validation.
- [ ] Retry, fallback va human approval.
- [ ] Idempotent tool va audit log.
- [ ] Amaliyot: xato tool bilan recovery ssenariysi.
- [ ] Natija: xavfli action oldidan confirmation.

### 174-kun — Agent mini-loyihasi

- [ ] Task planning agent yaratish.
- [ ] Kamida 3 ta xavfsiz tool.
- [ ] State, budget, timeout va audit log.
- [ ] Mock model bilan deterministik test.
- [ ] Failure ssenariylari hujjati.

## 30-hafta — Agent workflow va MCP

### 175-kun — Workflow orchestration

- [ ] Sequential, parallel va conditional node.
- [ ] State machine va checkpoint.
- [ ] Amaliyot: document analysis workflow.
- [ ] Har node uchun input/output contract.
- [ ] Natija: qayta davom ettirish imkoniyati.

### 176-kun — Multi-agent tizimi

- [ ] Supervisor va specialist pattern.
- [ ] Agentlar orasida context uzatish.
- [ ] Ortiqcha agent xarajati va koordinatsiya xatosi.
- [ ] Amaliyot: researcher-reviewer mock workflow.
- [ ] Natija: bitta agent bilan baseline taqqoslash.

### 177-kun — MCP asoslari

- [ ] MCP host, client, server, tool va resource tushunchalari.
- [ ] Tool schema va capability discovery.
- [ ] Permission va trust boundary.
- [ ] Amaliyot: lokal read-only MCP tool dizayni.
- [ ] Natija: input validation va aniq ruxsatlar.

### 178-kun — Agent evaluation

- [ ] Task success, step count, latency va cost.
- [ ] Tool selection accuracy.
- [ ] Trace asosida xato tahlili.
- [ ] Amaliyot: 20 ta agent scenario testi.
- [ ] Natija: pass/fail mezonlari.

### 179-kun — Agent security

- [ ] Least privilege va sandbox tushunchasi.
- [ ] Prompt orqali xavfli tool chaqirish tahdidi.
- [ ] Confirmation, allowlist va argument policy.
- [ ] Amaliyot: red-team testlari.
- [ ] Natija: destructive action bloklanadi.

### 180-kun — Agent yakuniy loyiha

- [ ] Backend AI Engineer yordamchisi.
- [ ] Roadmap qidirish, vazifa yaratish va progress tool’lari.
- [ ] RAG, memory, approval va audit log.
- [ ] Agent eval va security testlar.
- [ ] Demo, arxitektura diagrammasi va README.

---

# 10-bosqich — DevOps va Cloud

## 31-hafta — Production infrastructure va avtomatlashtirish

### 181-kun — Nginx va production web stack

- [ ] Reverse proxy, upstream va load balancing.
- [ ] TLS, redirect, request size va timeout sozlamalari.
- [ ] Static file, compression va xavfsiz headerlar.
- [ ] Amaliyot: FastAPI’ni Nginx ortida ishga tushirish.
- [ ] Natija: HTTPS va health check bilan production config.

### 182-kun — Kubernetes asoslari

- [ ] Cluster, node, pod, deployment va service.
- [ ] ConfigMap, Secret va namespace.
- [ ] Readiness/liveness probe va rolling update.
- [ ] Amaliyot: API container uchun manifestlar.
- [ ] Natija: lokal cluster’da deploy va rollback.

### 183-kun — Kubernetes state va scaling

- [ ] Stateless workload va persistent volume.
- [ ] Horizontal Pod Autoscaler tushunchasi.
- [ ] Resource request va limit.
- [ ] Amaliyot: load ostida replica oshirish.
- [ ] Natija: managed database tanlovini asoslash.

### 184-kun — Infrastructure as Code

- [ ] Terraform provider, resource, state va plan/apply.
- [ ] Module va environment separation.
- [ ] State’ni xavfsiz saqlash.
- [ ] Amaliyot: test cloud infratuzilmasini kodda ifodalash.
- [ ] Natija: review qilinadigan va qayta yaratiladigan infra.

### 185-kun — Prometheus, Grafana va alerting

- [ ] Counter, gauge va histogram metric’lari.
- [ ] RED: rate, error va duration.
- [ ] Dashboard va actionable alert.
- [ ] Amaliyot: API metric, dashboard va alert rule.
- [ ] Natija: latency/error oshganda signal olish.

### 186-kun — Backup va disaster recovery

- [ ] Backup, snapshot, replication va restore farqi.
- [ ] RPO va RTO.
- [ ] PostgreSQL, object storage va secret backup rejasi.
- [ ] Amaliyot: backup yaratish va alohida muhitda restore testi.
- [ ] Natija: disaster recovery runbook.

## 32-hafta — Linux, Docker va CI/CD

### 187-kun — Linux va shell

- [ ] Filesystem, user, permission, process va service.
- [ ] `ls`, `cd`, `cp`, `mv`, `grep`, `find`, `ps`, `kill`, `curl`.
- [ ] Environment variable va pipe.
- [ ] Amaliyot: backend serverni terminaldan boshqarish.
- [ ] Natija: log va process muammosini topish.

### 188-kun — Docker asoslari

- [ ] Image, container, layer va registry.
- [ ] Dockerfile, build va run.
- [ ] Port, volume va environment variable.
- [ ] Amaliyot: FastAPI servis uchun non-root container.
- [ ] Natija: kichik va takrorlanuvchi image.

### 189-kun — Docker Compose

- [ ] Ko‘p servisli ilova va network.
- [ ] API, PostgreSQL, Redis va worker servislarini ulash.
- [ ] Volume va health check.
- [ ] Amaliyot: bitta buyruq bilan butun stack’ni ishga tushirish.
- [ ] Natija: restart’dan keyin data saqlanadi.

### 190-kun — CI

- [ ] Continuous Integration maqsadi.
- [ ] GitHub Actions workflow, job va step.
- [ ] Lint, type check, test va build.
- [ ] Amaliyot: pull request uchun avtomatik tekshiruv.
- [ ] Natija: test o‘tmasa merge bloklanadi.

### 191-kun — CD va release

- [ ] Artifact, image tag va semantic version.
- [ ] Deployment, rollback va migration tartibi.
- [ ] Blue-green va rolling deployment tushunchalari.
- [ ] Amaliyot: tagged release pipeline loyihalash.
- [ ] Natija: eski versiyaga qaytish rejasi.

### 192-kun — Containerized loyiha

- [ ] RAG/Agent loyihasini container qilish.
- [ ] Compose’da barcha dependency’larni ulash.
- [ ] Secret’larni image ichiga kiritmaslik.
- [ ] CI’da test va image build.
- [ ] Local production-like ishga tushirish yo‘riqnomasi.

## 33-hafta — AWS/Azure, observability va production

### 193-kun — Cloud asoslari va IAM

- [ ] Region, availability zone va shared responsibility.
- [ ] Compute, storage, database va network servislar.
- [ ] IAM user, role, policy va least privilege.
- [ ] Amaliyot: ilova uchun minimal ruxsatlarni loyihalash.
- [ ] Natija: root/admin credential ishlatmaslik.

### 194-kun — Cloud networking va deployment

- [ ] VPC/VNet, subnet, route, firewall/security group.
- [ ] Public va private resource.
- [ ] DNS, TLS va domain.
- [ ] Amaliyot: API deployment arxitekturasini chizish.
- [ ] Natija: database internetga ochilmaydi.

### 195-kun — Managed database va storage

- [ ] RDS/Azure Database, backup va restore.
- [ ] Object storage: S3/Blob.
- [ ] Encryption at rest/in transit.
- [ ] Amaliyot: upload fayllarini object storage’ga ajratish.
- [ ] Natija: backup va disaster recovery rejasi.

### 196-kun — Observability

- [ ] Log, metric va trace farqi.
- [ ] Request ID, structured log va distributed trace.
- [ ] CPU, memory, latency, error rate va saturation.
- [ ] Amaliyot: dashboard va alert mezonlarini loyihalash.
- [ ] Natija: muammoni logdan foydalanuvchi requestigacha kuzatish.

### 197-kun — Production security va cost

- [ ] Secret manager, rotation va audit.
- [ ] Dependency/image scan va update siyosati.
- [ ] Autoscaling, budget va cost alert.
- [ ] LLM token xarajati va per-user quota.
- [ ] Natija: security va cost checklist.

### 198-kun — Yakuniy production loyiha

- [ ] Auth’li RAG yoki AI Agent backendni Cloud’ga deploy qilish.
- [ ] PostgreSQL, Redis, object storage va background worker.
- [ ] Docker, CI/CD, migration va rollback.
- [ ] Logging, monitoring, alert, backup va security.
- [ ] Load test, evaluation va yakuniy demo.
- [ ] CV/GitHub uchun loyiha tavsifi va arxitektura diagrammasi.

---

# 11-bosqich — Interview tayyorgarligi va WOW portfolio

## 34-hafta — Technical interview tayyorgarligi

### 199-kun — Python interview

- [ ] Mutable/immutable, reference, scope va closure.
- [ ] OOP, iterator, generator, decorator va context manager.
- [ ] GIL, memory management va garbage collection.
- [ ] AsyncIO, threading va multiprocessing tanlovi.
- [ ] 40 ta savolga ovoz chiqarib javob berish.

### 200-kun — Backend interview

- [ ] HTTP, REST, status code va idempotency.
- [ ] FastAPI lifecycle, dependency va async.
- [ ] Auth, JWT, cache, queue va WebSocket.
- [ ] 5 ta debugging ssenariysi.
- [ ] API dizaynni doskada tushuntirish.

### 201-kun — SQL va database interview

- [ ] JOIN, index, transaction, isolation va normalization.
- [ ] N+1, connection pool va query optimization.
- [ ] 15 ta SQL masala.
- [ ] `EXPLAIN` natijasini izohlash.
- [ ] Database schema design mashqi.

### 202-kun — AI/LLM interview

- [ ] Embedding, Transformer, token va context.
- [ ] RAG, chunking, retrieval, reranking va evaluation.
- [ ] Tool calling, agent, guardrail va prompt injection.
- [ ] Latency, token cost va fallback dizayni.
- [ ] Bir AI tizimining failure mode’larini tushuntirish.

### 203-kun — DSA va live coding

- [ ] 2 ta easy va 2 ta medium masala.
- [ ] Savol berish, constraint va edge case aniqlash.
- [ ] Koddan oldin yechim va Big O aytish.
- [ ] Test yozish va bug’ni ovoz chiqarib topish.
- [ ] 60 daqiqalik mock live coding.

### 204-kun — System design va mock interview

- [ ] 45 daqiqada AI chat/RAG tizimini dizayn qilish.
- [ ] Requirement, capacity, API, storage va scaling.
- [ ] Security, monitoring, backup va cost.
- [ ] 60 daqiqalik to‘liq mock interview.
- [ ] Javoblar, bo‘shliqlar va keyingi takrorlash rejasi.

## 35-hafta — WOW portfolio va ishga topshirish

### 205-kun — Portfolio strategiyasi

- [ ] Target vakansiyalardan talablarni yig‘ish.
- [ ] Har loyiha qaysi ko‘nikmani isbotlashini yozish.
- [ ] Oddiy tutorial clone’larni olib tashlash.
- [ ] Uchta flagship loyiha scope’ini muzlatish.
- [ ] GitHub profile va pinned repository rejasi.

### 206-kun — WOW loyiha 1: AI Knowledge Operating System

- [ ] PDF/DOCX/web ingestion, OCR va background queue.
- [ ] Hybrid RAG, reranking, citation va evaluation.
- [ ] Multi-tenant RBAC, audit log va PII himoyasi.
- [ ] Streaming chat, feedback va admin dashboard.
- [ ] Docker, CI/CD, monitoring va cloud deployment.

### 207-kun — WOW loyiha 2: Production AI Agent Platform

- [ ] Workflow builder, tool registry va approval gate.
- [ ] Memory, checkpoint, retry va budget control.
- [ ] MCP-compatible tool integratsiyasi.
- [ ] Trace viewer, agent evaluation va security tests.
- [ ] Real use case: interview coach yoki backend assistant.

### 208-kun — WOW loyiha 3: AI Backend Reliability Lab

- [ ] Azure primary va DeepSeek backup provider routing.
- [ ] Rate limit, queue, circuit breaker va semantic cache.
- [ ] Token/cost dashboard va per-user quota.
- [ ] Load test, chaos test va incident simulation.
- [ ] SLO, alert, runbook va postmortem.

### 209-kun — GitHub, CV va loyiha taqdimoti

- [ ] Har repo uchun professional README.
- [ ] Architecture diagram, demo GIF/video va live URL.
- [ ] Setup, test, API docs, security va trade-off bo‘limlari.
- [ ] CV’da natijani raqamlar bilan yozish.
- [ ] Inglizcha va yaponcha qisqa loyiha izohi tayyorlash.

### 210-kun — Yakuniy hiring simulation

- [ ] CV va GitHub review.
- [ ] 30 daqiqa recruiter interview.
- [ ] 60 daqiqa technical interview.
- [ ] 45 daqiqa system design.
- [ ] Portfolio demo va savol-javob.
- [ ] Kamchiliklar uchun 30 kunlik yakuniy reja.

---

# Yakuniy portfolio talablari

## 1. Production REST API

- [ ] FastAPI, PostgreSQL, Redis va background worker.
- [ ] Authentication, authorization va rate limiting.
- [ ] Unit, integration va end-to-end test.
- [ ] Docker, CI va dokumentatsiya.

## 2. Production RAG Knowledge Base

- [ ] Document ingestion va pgvector.
- [ ] Hybrid retrieval va source citation.
- [ ] Multi-user permission va evaluation.
- [ ] Security, monitoring va xarajat nazorati.

## 3. AI Agent Backend

- [ ] Tool calling, state va memory.
- [ ] Approval, audit va least privilege.
- [ ] Agent evaluation va failure recovery.
- [ ] Cloud deployment va observability.

# Ishga tayyorlik tekshiruvi

- [ ] Python kodini mustaqil yozaman va debugging qila olaman.
- [ ] AsyncIO, threading va multiprocessing farqini tushuntira olaman.
- [ ] FastAPI va PostgreSQL bilan production API yarata olaman.
- [ ] Test, authentication, cache va background job qo‘sha olaman.
- [ ] ML modelni API orqali production’ga chiqara olaman.
- [ ] LLM API, structured output va streaming bilan ishlay olaman.
- [ ] RAG tizimini qurib, retrieval sifatini baholay olaman.
- [ ] Xavfsiz tool-calling agent yarata olaman.
- [ ] Docker va CI/CD orqali loyihani deploy qila olaman.
- [ ] Cloud, monitoring, backup va security asoslarini qo‘llay olaman.
- [ ] GitHub’da kamida 3 ta sifatli portfolio loyiham bor.

# Haftalik hisobot shabloni

```md
# Hafta: [raqam]

## O‘rgangan mavzularim
- [ ]

## Yozgan kodlarim
- [ ]

## Eng qiyin bo‘lgan joylar
- [ ]

## Topilgan xatolar va yechimlar
- [ ]

## Mini-loyiha natijasi
- [ ]

## Keyingi haftaga qolgan vazifalar
- [ ]

## O‘z-o‘zimga baho
- Nazariya: /10
- Amaliyot: /10
- Mustaqillik: /10
```

# Muhim qoida

Roadmap’ni tez tugatish maqsad emas. Har bir bosqichda kod yozish, xato qilish, debugging qilish, test yozish va ishlaydigan loyiha chiqarish asosiy maqsaddir.
