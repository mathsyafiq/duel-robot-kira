# Duel Robot Kira

Game matematik untuk kanak-kanak bawah 15 tahun. Dua robot berlawan, dan setiap jawapan betul menjadi peluru. Soalan hanya guna tambah, tolak, darab dan bahagi.

A maths game for children under 15. Two robots fight, and every correct answer becomes a shot. Questions use only addition, subtraction, multiplication and division.

| Mod / Mode | Pemain / Players |
|---|---|
| Solo | Seorang lawan komputer / One player against the computer |
| Tanpa henti / Endless | Seorang, satu silap terus tamat / One player, one mistake ends it |
| Dua kumpulan / Two teams | Hingga 8 pemain setiap kumpulan pada satu skrin / Up to 8 players a team on one screen |
| Banyak peranti / Many devices | Telefon sendiri dengan kod bilik atau QR / Own phones with a room code or QR |

Main di / Play at: https://robomath.mathsyafiq.com

Buka terus dalam English dengan `?lang=en`. Open straight in English with `?lang=en`.

## Fail / Files

- `index.html`: keseluruhan game / the whole game
- `og.png`, `favicon.svg`: gambar pautan dan ikon / link preview and icon
- `lib/`: Firebase dan penjana QR / Firebase and the QR code generator
- `database.rules.json`: peraturan akses Firebase Realtime Database / the database access rules
- `apps-script/`: versi lama untuk Google Apps Script / the earlier Google Apps Script version

## Data

Mod banyak peranti menyimpan nama panggilan dan jawapan sahaja, tanpa log masuk. Bilik dipadam apabila pemain terakhir keluar. Bilik yang ditinggalkan dipadam selepas 6 jam, apabila bilik baharu dibuka.

The many devices mode stores only nicknames and answers, with no login. A room is deleted when the last player leaves. Abandoned rooms are deleted after 6 hours, the next time someone opens a new room.

## Hak cipta / Copyright

© 2026 [mathsyafiq.com](https://mathsyafiq.com). Hak cipta terpelihara. All rights reserved.
