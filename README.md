# quranix-hadith

[Quranix](https://github.com/quranix/quranix.github.io) অ্যাপের হাদিস ডেটা।

## বই

বুখারি, মুসলিম, আবু দাউদ, তিরমিজি, নাসাঈ ও ইবনে মাজাহ।

## ফোল্ডার

- `data/hadith/<বই>/chapter-<নম্বর>.js`: অধ্যায়ের হাদিস
- `data/hadith/<বই>/meta.json`: অধ্যায়ের নাম ও মোট সংখ্যা
- `data/hadith/<বই>/chapters.json`: অধ্যায়ের তালিকা

## যাচাই

```
node tools/check-data.mjs
```

প্রতিটি pull request-এ এই যাচাই নিজে থেকে চলে। অ্যাপ অধ্যায় ফাইলকে JSON হিসেবে পড়ে, তাই তালিকার শেষে বাড়তি comma রাখা যাবে না।

## উৎস ও অনুমতি

হাদিসের লেখা Sunnah.com, HadithBD ও Islamic Foundation থেকে মিশ্রভাবে সংগৃহীত।
প্রতিটি রেকর্ডের আলাদা উৎস জানা নেই, আর পুনঃপ্রচারের অনুমতি এখনো যাচাই হয়নি।
এই রিপো হাদিসের লেখা ব্যবহারের কোনো license দেয় না।
