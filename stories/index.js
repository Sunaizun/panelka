/* PANELKA CATALOG: each title has its own file in this folder.

   To add a real title, copy a file, add its script tag to index.html, then give each chapter a list of image files:
     { n:1, name:"Chapter name", pages:["pages/my-title/1/01.jpg","pages/my-title/1/02.jpg"] }
   and give the title a cover:  cover:"covers/my-title.jpg"
   The samples below use `panels` instead: small scripts the site draws itself.
     "scene|cast|text"   cast: A or B plus a face (. calm  + happy  - sad  ! shocked  > angry  _ eyes shut), lowercase = far away
     text: "A:" speech, "*" caption, "#" sound, several joined with " / "

   format: Manga | Manhwa | Manhua | Comic      rtl: reads right to left      tall: made for scrolling
   pal: sky top, sky bottom, far, middle, near, light */
const STORIES = [];
