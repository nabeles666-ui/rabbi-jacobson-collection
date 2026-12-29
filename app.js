// Descriptive titles based on catalog context and available machine transcripts/summaries.
// Preserve original archive records and media identifiers. Topic titles are editorial and revisable.
const ARCHIVE_TOPICS = {
  "lecture-01": {
    "title": "Chovot Halevavot: Obligations First: When to Take On Extra Practices",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-02": {
    "title": "Chovot Halevavot: Personal Safeguards and Going Beyond the Letter of the Law",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-03": {
    "title": "Chovot Halevavot: Obligation and Love in Serving Hashem",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-04": {
    "title": "Lashon Hara: Repentance and Repairing Reputational Harm",
    "category": "Mussar — Other",
    "series": null,
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-05": {
    "title": "Chovot Halevavot: Drawing Closer to Hashem Through Ongoing Devotion",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-06": {
    "title": "Chovot Halevavot: Voluntary Devotion in Everyday Jewish Life",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-07": {
    "title": "Chovot Halevavot: Learning Before Changing an Established Practice",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-08": {
    "title": "Chovot Halevavot: Understanding the Depth of Torah and Its Commentaries",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-09": {
    "title": "Chovot Halevavot: Choosing Whose Approval Matters",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-10": {
    "title": "Chovot Halevavot: Matching Spiritual Practices to One’s Level of Growth",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-11": {
    "title": "Shalom Bayit: Building Love Through Attention to a Spouse",
    "category": "Mussar — Other",
    "series": "Shalom Bayit",
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-12": {
    "title": "Chovot Halevavot: Chanufah: The Trap of Seeking Everyone’s Approval",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-13": {
    "title": "Parashat Zachor / Purim: Remembering Amalek and the Obligation of Zachor",
    "category": "Parsha / Weekly Sedra",
    "series": "Parashat Zachor / Purim",
    "aliases": "Parashat Parashas Torah portion weekly parsha sedra sidra פרשה",
    "also": [
      "Halacha"
    ],
    "review": false
  },
  "lecture-14": {
    "title": "Chovot Halevavot: Chanufah: Recognition, Praise and Flattery",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-15": {
    "title": "Accepting Unwanted Honor for Hashem’s Sake",
    "category": "Mussar — Other",
    "series": null,
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-16": {
    "title": "Purim: Preparing for Purim as a Festival",
    "category": "Halacha",
    "series": "Purim",
    "aliases": "",
    "review": false
  },
  "lecture-17": {
    "title": "Purim: The Seudah, Prayer and Drinking",
    "category": "Halacha",
    "series": "Purim",
    "aliases": "",
    "review": false
  },
  "lecture-18": {
    "title": "Shabbat: The Three Meals in the Wider Context of Divine Service",
    "category": "Mussar — Other",
    "series": "Shabbat",
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-19": {
    "title": "Chovot Halevavot: Appreciating Spiritual Progress Without Complacency",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-20": {
    "title": "Purim: Drinking on Purim: Qualifications and Meaning",
    "category": "Halacha",
    "series": "Purim",
    "aliases": "",
    "review": false
  },
  "lecture-21": {
    "title": "Chovot Halevavot: A Good Name, Legacy and the Desire for Recognition",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-22": {
    "title": "Purim: Mishloach Manot: Food Gifts and Friendship",
    "category": "Halacha",
    "series": "Purim",
    "aliases": "",
    "review": false
  },
  "lecture-23": {
    "title": "Chovot Halevavot: Overcoming the Yetzer Hara One Step at a Time",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-24": {
    "title": "Chovot Halevavot: Regret, Teshuvah and Remembering the Past",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-25": {
    "title": "Bringing Everyday Thoughts Into Divine Service",
    "category": "Mussar — Other",
    "series": null,
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-26": {
    "title": "Tanakh / Navi: Studying Tanakh With Respect for Earlier Generations",
    "category": "Hashkafa / Jewish Thought",
    "series": "Tanakh / Navi",
    "aliases": "",
    "review": false
  },
  "lecture-27": {
    "title": "Humility and the Transforming Energy of Teshuvah",
    "category": "Mussar — Other",
    "series": null,
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-28": {
    "title": "Niddah: Tractate Niddah: Introduction to Tumah and Taharah",
    "category": "Gemara / Talmud",
    "series": "Niddah",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "lecture-29": {
    "title": "Yom Tov: Smoking on Yom Tov and the Pressures of Social Expectations",
    "category": "Halacha",
    "series": "Yom Tov",
    "aliases": "",
    "also": [
      "Mussar — Other"
    ],
    "review": false
  },
  "lecture-30": {
    "title": "Prayer and Changes in a Divine Decree",
    "category": "Hashkafa / Jewish Thought",
    "series": null,
    "aliases": "",
    "review": false
  },
  "lecture-31": {
    "title": "Divine Mercy Without Change in Hashem’s Essence",
    "category": "Hashkafa / Jewish Thought",
    "series": null,
    "aliases": "",
    "review": false
  },
  "lecture-32": {
    "title": "Good Fortune as an Opportunity for Gratitude",
    "category": "Mussar — Other",
    "series": null,
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-33": {
    "title": "Niddah: Examination for Ritual Purity and Uncertainty",
    "category": "Gemara / Talmud",
    "series": "Niddah",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "lecture-34": {
    "title": "Maharal / Aggadah: Greatness, Og and the Destructive Eye",
    "category": "Hashkafa / Jewish Thought",
    "series": "Maharal / Aggadah",
    "aliases": "",
    "review": false
  },
  "lecture-35": {
    "title": "Building a Love of Torah Through Shared Learning",
    "category": "Mussar — Other",
    "series": null,
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-36": {
    "title": "Pause and Consider Before Judging Another Person",
    "category": "Mussar — Other",
    "series": null,
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-37": {
    "title": "Tisha B’Av: Mourning the Temple and the Pain of Spiritual Distance",
    "category": "Hashkafa / Jewish Thought",
    "series": "Tisha B’Av",
    "aliases": "",
    "review": false
  },
  "lecture-38": {
    "title": "Shaarei Teshuvah · Pirkei Avot: If Not for Myself: Moving Beyond Comfortable Limits",
    "category": "Mussar — Other",
    "series": "Shaarei Teshuvah · Pirkei Avot",
    "aliases": "Shaarei Teshuva Shaarei Tshuva Gates of Repentance Rabbeinu Yonah שערי תשובה Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-39": {
    "title": "Shaarei Teshuvah · Second Gate: If Not Now, When? The Urgency of Teshuvah",
    "category": "Mussar — Other",
    "series": "Shaarei Teshuvah · Second Gate",
    "aliases": "Shaarei Teshuva Shaarei Tshuva Gates of Repentance Rabbeinu Yonah שערי תשובה Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-40": {
    "title": "Shaarei Teshuvah: Degrees of Prohibition and the Responsibility to Repair",
    "category": "Mussar — Other",
    "series": "Shaarei Teshuvah",
    "aliases": "Shaarei Teshuva Shaarei Tshuva Gates of Repentance Rabbeinu Yonah שערי תשובה Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-41": {
    "title": "Shaarei Teshuvah: Giving and the Development of Generosity",
    "category": "Mussar — Other",
    "series": "Shaarei Teshuvah",
    "aliases": "Shaarei Teshuva Shaarei Tshuva Gates of Repentance Rabbeinu Yonah שערי תשובה Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-42": {
    "title": "Chayei Sarah: Eliezer’s Sign: Superstition and Reasoned Indicators",
    "category": "Parsha / Weekly Sedra",
    "series": "Chayei Sarah",
    "aliases": "Parashat Parashas Torah portion weekly parsha sedra sidra פרשה",
    "also": [
      "Halacha"
    ],
    "review": false
  },
  "lecture-43": {
    "title": "Shaarei Teshuvah: Boundaries Around Forbidden Relationships",
    "category": "Mussar — Other",
    "series": "Shaarei Teshuvah",
    "aliases": "Shaarei Teshuva Shaarei Tshuva Gates of Repentance Rabbeinu Yonah שערי תשובה Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-44": {
    "title": "Faith, Suffering and the Mission of a Life",
    "category": "Hashkafa / Jewish Thought",
    "series": null,
    "aliases": "",
    "review": false
  },
  "lecture-45": {
    "title": "Shaarei Teshuvah: Levels of Mockery, Dishonesty and Straight Speech",
    "category": "Mussar — Other",
    "series": "Shaarei Teshuvah",
    "aliases": "Shaarei Teshuva Shaarei Tshuva Gates of Repentance Rabbeinu Yonah שערי תשובה Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-46": {
    "title": "Shaarei Teshuvah: Exaggeration and the Reliability of Stories",
    "category": "Mussar — Other",
    "series": "Shaarei Teshuvah",
    "aliases": "Shaarei Teshuva Shaarei Tshuva Gates of Repentance Rabbeinu Yonah שערי תשובה Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-47": {
    "title": "Shaarei Teshuvah: Chanufah: Misleading Endorsements and Responsibility",
    "category": "Mussar — Other",
    "series": "Shaarei Teshuvah",
    "aliases": "Shaarei Teshuva Shaarei Tshuva Gates of Repentance Rabbeinu Yonah שערי תשובה Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-48": {
    "title": "Shaarei Teshuvah: Why Habitual Lashon Hara Is Destructive",
    "category": "Mussar — Other",
    "series": "Shaarei Teshuvah",
    "aliases": "Shaarei Teshuva Shaarei Tshuva Gates of Repentance Rabbeinu Yonah שערי תשובה Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-49": {
    "title": "Shaarei Teshuvah: Training the Tongue for Restraint and Constructive Speech",
    "category": "Mussar — Other",
    "series": "Shaarei Teshuvah",
    "aliases": "Shaarei Teshuva Shaarei Tshuva Gates of Repentance Rabbeinu Yonah שערי תשובה Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-50": {
    "title": "Shaarei Teshuvah: Lashon Hara: Truth, Purpose and Necessary Testimony",
    "category": "Mussar — Other",
    "series": "Shaarei Teshuvah",
    "aliases": "Shaarei Teshuva Shaarei Tshuva Gates of Repentance Rabbeinu Yonah שערי תשובה Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-51": {
    "title": "Shalom Bayit: Intention, Intimacy and Giving in Marriage",
    "category": "Mussar — Other",
    "series": "Shalom Bayit",
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-52": {
    "title": "Pesach: Matzah, Spiritual Freedom and Divine Service",
    "category": "Hashkafa / Jewish Thought",
    "series": "Pesach",
    "aliases": "",
    "review": false
  },
  "lecture-53": {
    "title": "Pesach: Remembering Slavery: Empathy and Gratitude",
    "category": "Mussar — Other",
    "series": "Pesach",
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "lecture-54": {
    "title": "Stepping Back From Machloket and Seeking Objective Counsel",
    "category": "Mussar — Other",
    "series": null,
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-ed632d3a3e260025": {
    "title": "Chovot Halevavot: Humility and the Meaning of True Greatness",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-3add1c43fd2cd3f5": {
    "title": "Chovot Halevavot: Pride in Proper Perspective — Short Excerpt",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-2041f1b8894d06b6": {
    "title": "Chovot Halevavot: A Short Discussion of the Mitzvah of Peru Urevu",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-2609fdc6fbd32ddc": {
    "title": "Chovot Halevavot: Perspective, Eternity and the Value of This World",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-e9a8ffdc06e02b92": {
    "title": "Chovot Halevavot: Trust in Hashem Rather Than One’s Livelihood",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-c6aae404d5d37065": {
    "title": "Nine Days: Laundering During the Nine Days",
    "category": "Halacha",
    "series": "Nine Days",
    "aliases": "",
    "review": false
  },
  "likely-fcf5c7a306b756b5": {
    "title": "Livelihood, Human Effort and Divine Providence",
    "category": "Mussar — Other",
    "series": null,
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-b16bb5d9a9678d07": {
    "title": "Yom Tov: Lighting Fires and the Laws of Yom Tov",
    "category": "Halacha",
    "series": "Yom Tov",
    "aliases": "",
    "review": false
  },
  "likely-9a88801c7e368425": {
    "title": "Chovot Halevavot: Consistent Devotion Rather Than Sporadic Action",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-cee77a3b53bf92bd": {
    "title": "Humility Before Hashem — A Basketball Analogy",
    "category": "Mussar — Other",
    "series": null,
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-2826f9a7a61654a8": {
    "title": "Chovot Halevavot: Understanding Humility and Submission (Hachna’ah)",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-1242e9c244ccf711": {
    "title": "Tanakh / Navi: Introduction to Studying Tanakh as Torah",
    "category": "Hashkafa / Jewish Thought",
    "series": "Tanakh / Navi",
    "aliases": "",
    "review": false
  },
  "likely-90d3255fd970ce40": {
    "title": "Tanakh / Navi: Learning From Earlier Generations",
    "category": "Hashkafa / Jewish Thought",
    "series": "Tanakh / Navi",
    "aliases": "",
    "review": false
  },
  "likely-cea74ca80c0ced25": {
    "title": "Tanakh / Navi: What Tanakh Teaches About Jewish Life",
    "category": "Hashkafa / Jewish Thought",
    "series": "Tanakh / Navi",
    "aliases": "",
    "review": false
  },
  "likely-7ee9b14ea78ec8d3": {
    "title": "Chovot Halevavot: Generosity With Money, Time and Knowledge",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-ce239868f16b8076": {
    "title": "Chovot Halevavot: Giving Ma’aser and the Limits of Personal Charity",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-eab58d766d651448": {
    "title": "Chovot Halevavot: Ma’aser and the Generosity of Jewish Society — Excerpt",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-5611c36457173220": {
    "title": "Chovot Halevavot: Alacrity and Overcoming Laziness",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-3163bbdff580066f": {
    "title": "Chovot Halevavot: Emunah and Bitachon: Understanding Trust",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-383175dc0e89deb1": {
    "title": "Pesach: Afikoman at Midnight: The Avnei Nezer’s Approach",
    "category": "Halacha",
    "series": "Pesach",
    "aliases": "",
    "review": false
  },
  "likely-842e9f9a520a624c": {
    "title": "Pesach: Afikoman: Preserving Its Taste and Timing",
    "category": "Halacha",
    "series": "Pesach",
    "aliases": "",
    "review": false
  },
  "likely-a512993b460e2140": {
    "title": "Pesach: Afikoman: A Conditional Approach to Timing",
    "category": "Halacha",
    "series": "Pesach",
    "aliases": "",
    "review": false
  },
  "likely-399a4a31a401a116": {
    "title": "Chovot Halevavot: Free Choice, Character and the Circumstances We Face",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-35172c495214f654": {
    "title": "Chovot Halevavot: Divine Providence and the Jewish People",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-950d5655ee322df4": {
    "title": "Purim: Haman, Mordechai and the Omer Offering",
    "category": "Hashkafa / Jewish Thought",
    "series": "Purim",
    "aliases": "",
    "review": false
  },
  "likely-873b8e0febd9063d": {
    "title": "Tefillin: The Order of Rashi and Rabbeinu Tam Tefillin",
    "category": "Halacha",
    "series": "Tefillin",
    "aliases": "",
    "review": false
  },
  "likely-cd456750a1043a43": {
    "title": "Pesach: Preparing for the Seder — Short Introduction",
    "category": "Halacha",
    "series": "Pesach",
    "aliases": "",
    "review": false
  },
  "likely-e7eea75508b01845": {
    "title": "Mesillat Yesharim: Prayer, Emunah and Trust in Hashem’s Judgment",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-2dcf44cd6dfad4c4": {
    "title": "Bava Batra: Projections Into Public Space and Property Rights",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-cf9b329c0f9da974": {
    "title": "Bava Batra: Property Boundaries and What a Sale Includes",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-c65944882f8d56dc": {
    "title": "Bava Batra: What Is Included in the Sale of a Town?",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-75d64516f0ec95ed": {
    "title": "Bava Batra: What Is Included in the Sale of a Field or House?",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-1971e67588b9fd34": {
    "title": "Bava Batra: Acquiring a Debt Document and Its Rights",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-37fd1969f89fbbfb": {
    "title": "Gemara Study — Transcript Requires Review",
    "category": "Gemara / Talmud",
    "series": null,
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": true
  },
  "likely-7002b9fe6737c8fc": {
    "title": "Bava Batra: Documents, Legal Tradition and Reasoning",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-9ac8eb1e4979c47a": {
    "title": "Bava Batra / Aggadah: The Frog, Serpent and Symbolism of Torah Learning",
    "category": "Gemara / Talmud",
    "series": "Bava Batra / Aggadah",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-ccdd3ca844c3e8bd": {
    "title": "Bava Batra: Selling a Donkey and Its Equipment",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-e44ca166542ae19d": {
    "title": "Shabbat: The Melacha of Dash: Shelling and Extraction",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-91fe4cd2ec6a1237": {
    "title": "Shabbat: Squeezing Juice From Fruits on Shabbat",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-5c9a4316b4639993": {
    "title": "Shabbat: Squeezing Wet Towels and Hair",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-9036052ba73d155d": {
    "title": "Shabbat: Borer: Three Conditions for Permitted Selection",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-1660a94958a48cf4": {
    "title": "Shabbat: Borer: Selecting Between Different Foods",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-09b338f69661a74b": {
    "title": "Mesillat Yesharim · Chapter 21: Acquiring Chassidut Through Contemplation",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 21",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-43ff87443e4acba3": {
    "title": "Mesillat Yesharim · Chapter 21: Inner Devotion and Its Expression in Action",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 21",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-877469fa12f0d42e": {
    "title": "Vayigash: Joseph, Famine and Yaakov’s Descent to Egypt",
    "category": "Parsha / Weekly Sedra",
    "series": "Vayigash",
    "aliases": "Parashat Parashas Torah portion weekly parsha sedra sidra פרשה",
    "review": false
  },
  "likely-054099375fbfe0aa": {
    "title": "Vayechi: The Distinct Roles of the Twelve Tribes",
    "category": "Parsha / Weekly Sedra",
    "series": "Vayechi",
    "aliases": "Parashat Parashas Torah portion weekly parsha sedra sidra פרשה",
    "review": false
  },
  "likely-e94ea5b90b815f4c": {
    "title": "Bava Batra / Aggadah: Torah Learning, Spiritual Growth and Financial Support",
    "category": "Gemara / Talmud",
    "series": "Bava Batra / Aggadah",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-87da071cf30e551a": {
    "title": "Bava Batra: Wine, Vinegar and Legal Classifications",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-3db0b6d236165f31": {
    "title": "Bava Batra: Acquiring Goods Through a Container or Courtyard",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-6ca6215f4e334edb": {
    "title": "Shabbat: Borer: Sorting Silverware and Utensils",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-9f7afa688b86b061": {
    "title": "Shabbat: Borer: Separating Liquid From Sediment",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-25221b5e36cbc903": {
    "title": "Bava Batra: Acquisition Through Handing Over Reins",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-aa3698fbd197dfab": {
    "title": "Aggadah: Aggadah Class — Brief Opening Fragment",
    "category": "Gemara / Talmud",
    "series": "Aggadah",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-caf6d6738a1bd519": {
    "title": "Bava Batra: Liability for Goods Taken for Inspection",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-5165302624b788c0": {
    "title": "Bava Batra: The Gravity of Taking Another Person’s Property",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-69f215bfe1607d06": {
    "title": "Shabbat: Borer: Removing an Insect From a Drink",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-e587b2a835de6ca0": {
    "title": "Shabbat: Tochen: Grinding and Fine Chopping",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-ab4d89fff36c6406": {
    "title": "Halacha Class — Transcript Requires Review",
    "category": "Halacha",
    "series": null,
    "aliases": "",
    "review": true
  },
  "likely-d7caaf7430d435e0": {
    "title": "Bava Batra / Aggadah: Maharal’s Symbolism and Measures in the Gemara",
    "category": "Gemara / Talmud",
    "series": "Bava Batra / Aggadah",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-28af0d3269e544a3": {
    "title": "Gemara Study — Transcript Requires Review",
    "category": "Gemara / Talmud",
    "series": null,
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": true
  },
  "likely-2339a10e0b609f46": {
    "title": "Shabbat: Tochen: Dicing and Slicing Food",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-d71c2ba8185b43ee": {
    "title": "Bava Batra: Permitted Impurities in the Sale of Produce",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-c20ef9f8a83b3303": {
    "title": "Bava Batra: When Wine Turns to Vinegar",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-ff490ff10d363d28": {
    "title": "Shabbat: Salting Cooked Foods",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-ba2dcf0169fcf3ed": {
    "title": "Shabbat: Cooking on Shabbat — Transcript Requires Review",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": true
  },
  "likely-68f8689baa57044e": {
    "title": "Bava Batra / Aggadah: Rabbi Eliezer and Rabbi Yehoshua on the Ship",
    "category": "Gemara / Talmud",
    "series": "Bava Batra / Aggadah",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-94e978f22855ea19": {
    "title": "Bava Batra / Aggadah: Leviathan and the Future Reward of the Tzaddikim",
    "category": "Gemara / Talmud",
    "series": "Bava Batra / Aggadah",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-1e46d614d4d28260": {
    "title": "Pesach / Mishnah Berurah: Charoset: Preparation and Symbolism",
    "category": "Halacha",
    "series": "Pesach / Mishnah Berurah",
    "aliases": "",
    "review": false
  },
  "likely-adf55531cfe0a54b": {
    "title": "Pesach / Mishnah Berurah: The Seder Plate and Lechem Oni",
    "category": "Halacha",
    "series": "Pesach / Mishnah Berurah",
    "aliases": "",
    "review": false
  },
  "likely-c73fafc4c7e26a55": {
    "title": "Pesach / Mishnah Berurah: Preparing Maror Without Losing Its Bitterness",
    "category": "Halacha",
    "series": "Pesach / Mishnah Berurah",
    "aliases": "",
    "review": false
  },
  "likely-7a02eed7deea9072": {
    "title": "Gratitude for Life and Physical Abilities",
    "category": "Mussar — Other",
    "series": null,
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-b4d419919ccecc50": {
    "title": "Mesillat Yesharim: Bravery, Foolish Risk and Proper Precaution",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-ad8e9e4ccb9efcca": {
    "title": "Mesillat Yesharim: Distinguishing Real Danger From Empty Fear",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-738d234a8927df85": {
    "title": "Mesillat Yesharim: Prudent Caution Versus Excessive Fear",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-1c2ba46455717aa4": {
    "title": "Mesillat Yesharim: Overcoming Immediate Comfort for Higher Goals",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-b4106b8f6d4280a4": {
    "title": "Mesillat Yesharim: Avoiding Self-Serving Calculations in Mitzvot",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-691ae7ae77f25c20": {
    "title": "Mesillat Yesharim: Matzah and the Urgency of Performing Mitzvot",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-77bd9866503f4eb9": {
    "title": "Mesillat Yesharim: Recognizing Hashem’s Constant Kindness",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-033fde3a36e69e02": {
    "title": "Mesillat Yesharim: Overcoming Laziness and the Pursuit of Comfort",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-7daf04a17a39a4f4": {
    "title": "Purim / Mishnah Berurah: Purim Laws in the Mishnah Berurah",
    "category": "Halacha",
    "series": "Purim / Mishnah Berurah",
    "aliases": "",
    "review": false
  },
  "likely-0f79a84315faba38": {
    "title": "Mesillat Yesharim: The Seed of Eternity: Seeing Human Potential",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-5175c0406f688327": {
    "title": "Shaarei Teshuvah: Mockery and the Four Groups Excluded From the Shechina",
    "category": "Mussar — Other",
    "series": "Shaarei Teshuvah",
    "aliases": "Shaarei Teshuva Shaarei Tshuva Gates of Repentance Rabbeinu Yonah שערי תשובה Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-dc51d46938e5cc1e": {
    "title": "Completing the Mitzvah You Begin",
    "category": "Mussar — Other",
    "series": null,
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-90938321e2a86809": {
    "title": "Baseless Hatred and the Meaning of Genuine Love",
    "category": "Mussar — Other",
    "series": null,
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-cb00be4f88e6fec8": {
    "title": "Mesillat Yesharim: Gezeilah: Ethical Competition and an Employer’s Time",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-b9c856eceba3cc0c": {
    "title": "Mesillat Yesharim: Gezeilah: The Gravity of Even Small Theft",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-9638f9d99c41e933": {
    "title": "Mesillat Yesharim: Hishtadlut: Making the Effort — Short Excerpt",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-8fbde84a901dcbbb": {
    "title": "Mesillat Yesharim: Honesty: Training the Mind to Avoid Theft",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-99950a863771a803": {
    "title": "Understanding the Response to Sinat Chinam",
    "category": "Mussar — Other",
    "series": null,
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-39125704a1152738": {
    "title": "Chovot Halevavot: Developing Inner Mitzvot and Awareness of Hashem",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-0a95fc19bcb56463": {
    "title": "Chovot Halevavot: Chovot Halevavot — Audio Review Needed",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": true
  },
  "likely-4213f76e39003fad": {
    "title": "Mesillat Yesharim · Chapter 19: Piety in Everyday Conduct — Transcript Requires Review",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": true
  },
  "likely-155bc72a1e0377ef": {
    "title": "Bava Metzia: Rabbi Yochanan’s Beauty and the Mikveh",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-1e6dbfc9e12338ce": {
    "title": "Shabbat: Candle Lighting for Guests and Family Members",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-efc1e3552efc83c9": {
    "title": "Bava Metzia: Torah Continuity Across Generations",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-a6f3d2e58eeda690": {
    "title": "Mesillat Yesharim · Chapter 19: Gemilut Chasadim: Kindness Beyond Monetary Charity",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-5ebffc2a8db32047": {
    "title": "Bava Metzia: Gemara Study — Transcript Requires Review",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": true
  },
  "likely-93d658e34c6cf0e0": {
    "title": "Torah Learning Through Repetition and Sustained Effort",
    "category": "Hashkafa / Jewish Thought",
    "series": null,
    "aliases": "",
    "review": false
  },
  "likely-96ffcafd0873f818": {
    "title": "Mesillat Yesharim · Chapter 19: Chesed and Divine Mercy: Middah Keneged Middah",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-7add020131f48593": {
    "title": "Bava Metzia: Workers, Threshing and the Completion of Produce",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-6a6497f7f3c0c361": {
    "title": "Bava Metzia: A Vineyard Worker’s Right to Eat",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-96e1a2301c3c065f": {
    "title": "Mesillat Yesharim · Chapter 19: Forbearance and Overlooking Personal Slights",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-6dfc226b7d5ea973": {
    "title": "David’s Response to His Enemies — Brief Excerpt",
    "category": "Mussar — Other",
    "series": null,
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-0808dff299e3f9cd": {
    "title": "Bava Metzia: Workers’ Rights to Produce: Entitlement or Permission?",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-f0e89ff067ac638c": {
    "title": "Shabbat: When Shabbat Candles Were Not Lit",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-6f6d0f3eb305af14": {
    "title": "Mesillat Yesharim · Chapter 19: Yirah and Ahavah in Performing Mitzvot",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-4d4ee9d603d59240": {
    "title": "Bava Metzia: The Shepherd and an Animal Lost in the River",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-eba882be79fea103": {
    "title": "Shabbat: Shabbat Prayers — Transcript Requires Review",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": true
  },
  "likely-b5b8101e05bd3d03": {
    "title": "Mesillat Yesharim · Chapter 19: The Inner Feelings That Accompany Mitzvot",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-55727bc07cacc4bf": {
    "title": "Bava Metzia: Borrowing With the Owner: She’eilah BeBa’alim",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-4fe23685133fc3cf": {
    "title": "Shabbat / Prayer: Completing the Correct Amidah Blessing on Shabbat",
    "category": "Halacha",
    "series": "Shabbat / Prayer",
    "aliases": "",
    "review": false
  },
  "likely-92697dbfc628f607": {
    "title": "Bava Metzia: When the Owner’s Presence Exempts a Borrower",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-eca6e0942c0c9cea": {
    "title": "Shabbat / Prayer: Mistakes During the Shabbat Amidah",
    "category": "Halacha",
    "series": "Shabbat / Prayer",
    "aliases": "",
    "review": false
  },
  "likely-d883721aac618084": {
    "title": "Bava Metzia: A Husband’s Rights in His Wife’s Property",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-850d6344d68622ca": {
    "title": "Shabbat / Prayer: Correcting a Weekday Amidah Recited on Shabbat",
    "category": "Halacha",
    "series": "Shabbat / Prayer",
    "aliases": "",
    "review": false
  },
  "likely-ce2a70ffc91c6b6c": {
    "title": "Bava Metzia: Claims, Admissions, and the Obligation to Swear",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-719069ca476d1728": {
    "title": "Mesillat Yesharim · Chapter 19: Standing Before Hashem in Prayer",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-b710484b2b29fa9b": {
    "title": "Bava Metzia: Land, Tenancy and Agricultural Tithes",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-0e3c5e8df1d17e46": {
    "title": "Bava Metzia: Tenant’s Rights to Produce and Property",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-f4a9afca425ab63a": {
    "title": "Shabbat: Kiddush and the Shabbat Meal — Transcript Requires Review",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": true
  },
  "likely-e84167dce2b7e6d5": {
    "title": "Mesillat Yesharim · Chapter 19: Honoring and Beautifying the Mitzvot",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-1b453ef070719459": {
    "title": "Bava Metzia: Acquisition Through a Courtyard Without the Owner’s Knowledge",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-0f9046094d292385": {
    "title": "Shabbat: Choosing Quality Wine for Kiddush",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-626a4c309e3cbcd9": {
    "title": "Mesillat Yesharim · Chapter 19: Reverence for Torah and Objects of Mitzvah",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-f016bbd7e48a4d63": {
    "title": "Bava Metzia: Collateral, Ownership and the Borrower’s Estate",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-3fde3a9bb2c92c63": {
    "title": "Shabbat: Remembering and Observing Shabbat Through Kiddush",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-b8dedd14342bea9d": {
    "title": "Avraham Avinu and the Purpose of Creation",
    "category": "Hashkafa / Jewish Thought",
    "series": null,
    "aliases": "",
    "review": false
  },
  "likely-c40e30ebfccad522": {
    "title": "Mesillat Yesharim · Chapter 19: Beautifying Each Mitzvah Out of Reverence",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-6f5a9434414be35c": {
    "title": "Bava Metzia: Sharecropping and the Minimum Harvest",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-6a9857cc2b874081": {
    "title": "Shabbat: The Kiddush Cup: Wholeness and Cleanliness",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-3da1a4c26528262c": {
    "title": "Bava Metzia: Crop Failure and the Tenant’s Liability",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-3ed7bf64ec48c3fe": {
    "title": "Mesillat Yesharim · Chapter 19: Kavod Shabbat: Creating an Atmosphere of Honor",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-a87776ce35d814d7": {
    "title": "Bava Metzia: Trees and Boundaries Between Neighboring Fields",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-decbbb10a3e979a4": {
    "title": "Shabbat: Kiddush Practice — Transcript Requires Review",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": true
  },
  "likely-86c808be7d44790e": {
    "title": "Mesillat Yesharim · Chapter 19: Seeing Mitzvot as Precious Gifts",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-b63d7fbec1e8b126": {
    "title": "Bava Metzia: A Neighbor’s Priority to Purchase Land",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-52fe21832718d1a0": {
    "title": "Shabbat: Kiddush Laws — Class Announcements and Brief Excerpt",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-ec38dbefe9c3c6b3": {
    "title": "Shabbat: How Much Wine Must Be Drunk for Kiddush?",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-a7de9b157bce69a6": {
    "title": "Mesillat Yesharim · Chapter 19: Preparing for Shabbat With Reverence",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-882f1197084cd79c": {
    "title": "Bava Metzia: Rights to Crops and Profits During a Lease",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-0e4bc0638c894d4e": {
    "title": "Shabbat: Kiddush Before Eating in the Morning",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-6f6c94ea1f3f4ce7": {
    "title": "Bava Metzia: When Trees Die: Wood, Produce and Ownership",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-918a52dc9e1a9831": {
    "title": "Shabbat: Eating Before Morning Prayer and Chamar Medinah",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-9084c7cd9c373f23": {
    "title": "Mesillat Yesharim · Chapter 19: Respect for Torah Through Cleanliness and Conduct",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-694beb6c3254fb46": {
    "title": "Bava Metzia: The Prohibition Against Delaying Wages",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-93c77cb6b80d0917": {
    "title": "Shabbat: Kiddush Bemakom Seudah",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-c34b57bb7a96ff2c": {
    "title": "Mesillat Yesharim · Chapter 19: Reverence for the Synagogue and Divine Presence",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-2e95683bbca53d40": {
    "title": "Bava Metzia: Seizing Collateral Without Entering a Debtor’s Home",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-b324a64c5e4a4ccb": {
    "title": "Mesillat Yesharim · Chapter 19: What It Means to Love Hashem Deeply",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-67a532abd52987b6": {
    "title": "Bava Metzia: The Creditor’s Duties Toward a Poor Borrower",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-5e546ce1c7fbdf3d": {
    "title": "Shabbat: Wine and the Meal Required for Kiddush",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-509681e937b221e2": {
    "title": "Mesillat Yesharim · Chapter 19: Cultivating Genuine Love of Hashem",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-1e77709f0c8259c1": {
    "title": "Bava Metzia: The Landlord’s Obligation to Maintain a Floor",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-1de0038b9fd592cd": {
    "title": "Shabbat: Shalosh Seudot: Food and Timing",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-32749197b267dd6c": {
    "title": "Mesillat Yesharim · Chapter 19: Prayer and Awareness of Hashem’s Love",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-6f07f78e09303c84": {
    "title": "The Difference Between Emotional and Intellectual Understanding",
    "category": "Hashkafa / Jewish Thought",
    "series": null,
    "aliases": "",
    "review": false
  },
  "likely-59f5dc0aa2886e06": {
    "title": "Faith in Times of Good and Suffering — Brief Excerpt",
    "category": "Hashkafa / Jewish Thought",
    "series": null,
    "aliases": "",
    "review": false
  },
  "likely-0ac99eb5606bca7a": {
    "title": "Bava Metzia: Communal Offerings and Acquiring Produce",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-717319fcf17dca92": {
    "title": "Shabbat: Lechem Mishneh: Sharing the Blessing at the Table",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-026b373a1f9ae67b": {
    "title": "Rav Shach and a Life of Torah",
    "category": "Hashkafa / Jewish Thought",
    "series": null,
    "aliases": "",
    "review": false
  },
  "likely-0be364d3485e289c": {
    "title": "Chovot Halevavot: Suffering, Hishtadlut and Trust in Hashem",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-a16444146e1c9d26": {
    "title": "Bava Metzia: Communal Ownership and the Grain of Shemitah",
    "category": "Gemara / Talmud",
    "series": "Bava Metzia",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-684e81b197e6b751": {
    "title": "Bava Batra: The Relationship Between Bava Kamma, Metzia and Batra",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-18fdd6c14c5868a8": {
    "title": "Shabbat: Responding to Trouble and Praying on Shabbat",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-3249a6b5129667f6": {
    "title": "Bava Batra: Mechitzah: Walls and Dividing Property",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-656580b1ca5845f8": {
    "title": "Maintaining Love of Hashem Through Hardship",
    "category": "Mussar — Other",
    "series": null,
    "aliases": "Musr Musar mussar מוסר Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-1c512dd7625781aa": {
    "title": "Bava Batra: Walls, Privacy and Boundaries in Gardens and Fields",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-fe4e6d9583f67b7f": {
    "title": "Shabbat: Shabbat Rest and Torah Learning",
    "category": "Halacha",
    "series": "Shabbat",
    "aliases": "",
    "review": false
  },
  "likely-dbbe7b0ac8bd8e5c": {
    "title": "Mesillat Yesharim · Chapter 19: Loving Hashem Beyond Material Gratitude",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim · Chapter 19",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-1e0689cca888f5ed": {
    "title": "Bava Batra: Claims of Repayment Before a Debt Is Due",
    "category": "Gemara / Talmud",
    "series": "Bava Batra",
    "aliases": "Gemorah Daf Shiur Talmud גמרא תלמוד",
    "review": false
  },
  "likely-a72d077d2c7a78be": {
    "title": "Torah Reading: Speaking During Kriat HaTorah",
    "category": "Halacha",
    "series": "Torah Reading",
    "aliases": "",
    "review": false
  },
  "likely-7896e2a9e854beda": {
    "title": "Zera LeVatalah — Short Fragment",
    "category": "Other / Review",
    "series": null,
    "aliases": "",
    "review": true
  },
  "likely-2c9e621e52e97177": {
    "title": "Chovot Halevavot: True Love Versus Superficial Attraction",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-ace2215c183a3aa6": {
    "title": "Chovot Halevavot: Developing Love Through Appreciation of the Good",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-bb7a8559bb2cb743": {
    "title": "Pesach: Roasted Meat at the Pesach Seder",
    "category": "Halacha",
    "series": "Pesach",
    "aliases": "",
    "review": false
  },
  "likely-84dadfdbe9318444": {
    "title": "Pesach: Continuing the Story of the Exodus After the Seder",
    "category": "Halacha",
    "series": "Pesach",
    "aliases": "",
    "review": false
  },
  "likely-1bff041d4ad2a543": {
    "title": "Chovot Halevavot: Perfecting Mind and Character as an Ongoing Task",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-b2e4704639013202": {
    "title": "Pesach: Preparing for Pesach and Bedikat Chametz",
    "category": "Halacha",
    "series": "Pesach",
    "aliases": "",
    "review": false
  },
  "likely-7bda46b18038928d": {
    "title": "Pesach: Where Chametz Must Be Searched For",
    "category": "Halacha",
    "series": "Pesach",
    "aliases": "",
    "review": false
  },
  "likely-892b8828858f0013": {
    "title": "Pesach: Checking Books and Clothing for Chametz",
    "category": "Halacha",
    "series": "Pesach",
    "aliases": "",
    "review": false
  },
  "likely-cbaa8b8b1613e205": {
    "title": "Chovot Halevavot: Introduction: Gradual Growth and Honest Self-Assessment",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-e8a15feee6b1a2a3": {
    "title": "Chovot Halevavot: Understanding the Oneness of Hashem",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-e1e68cfc9690e8d3": {
    "title": "Mesillat Yesharim: Prayer, Solitude and Developing Awareness of Hashem",
    "category": "Mussar — Mesillat Yesharim (Path of the Just)",
    "series": "Mesillat Yesharim",
    "aliases": "Mesilat Yesharim Mesillas Yesharim Misilat Yesharim Nesilat Yesharim Pathways of the Just The Path of the Just Ramchal מוסר מסילת ישרים Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-776dd8646383a7cc": {
    "title": "Davening, Learning and Spiritual Devotion",
    "category": "Hashkafa / Jewish Thought",
    "series": null,
    "aliases": "",
    "review": false
  },
  "likely-6600bae67915fa9b": {
    "title": "Shavuot: The Exodus and the Significance of Shavuot",
    "category": "Hashkafa / Jewish Thought",
    "series": "Shavuot",
    "aliases": "",
    "review": false
  },
  "likely-17c15f0e03e1623d": {
    "title": "Chovot Halevavot: Taking Initiative Rather Than Missing Opportunities",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-9088940337b6ec96": {
    "title": "Observing the Wonders of Creation",
    "category": "Hashkafa / Jewish Thought",
    "series": null,
    "aliases": "",
    "review": false
  },
  "likely-98143f54b2c9219d": {
    "title": "Wedding Recording — Content and Attribution Unverified",
    "category": "Other / Review",
    "series": null,
    "aliases": "",
    "review": true
  },
  "likely-9124fd2b0b979a99": {
    "title": "Knowledge and Belief in Hashem’s Oneness",
    "category": "Hashkafa / Jewish Thought",
    "series": null,
    "aliases": "",
    "review": false
  },
  "likely-874a6703289bf909": {
    "title": "Chovot Halevavot: Keeping the Mind Focused Amid Material Distractions",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-84488bda1c44ed8e": {
    "title": "Chovot Halevavot: Kelm and Slabodka: Approaches to Self-Improvement",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-1e00a7b801aa4ba2": {
    "title": "Chovot Halevavot: The Island Parable and Priorities in This World",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-de5aec9726140e3e": {
    "title": "Chovot Halevavot: The King on a Temporary Throne: Preparing for Eternity",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-1be415374cbb1d36": {
    "title": "Chovot Halevavot: Speaking Often About Hashem — Short Excerpt",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-67e21164707bed8b": {
    "title": "Chovot Halevavot: Perfecting the Mind and Responding to Life’s Tests",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-57ff9187b3419096": {
    "title": "Chovot Halevavot: Seeing Everything in Relation to Hashem",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-cae6c82988d21c51": {
    "title": "Chovot Halevavot: Accepting the Burden of Divine Service",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-e7901996b51f976f": {
    "title": "Chovot Halevavot: The Mitzvot as Opportunities for Personal Growth",
    "category": "Mussar — Other",
    "series": "Chovot Halevavot",
    "aliases": "Chovos Halevavos Chovot Halvovot Duties of the Heart חובות הלבבות Musr Musar Mussar מוסר",
    "review": false
  },
  "likely-4a8ad8ceb3ee1e45": {
    "title": "Purim: Matanot La’Evyonim: The Required Gifts",
    "category": "Halacha",
    "series": "Purim",
    "aliases": "",
    "review": false
  },
  "likely-89068f94ee2ffea7": {
    "title": "Purim: Matanot La’Evyonim: Giving Through Others",
    "category": "Halacha",
    "series": "Purim",
    "aliases": "",
    "review": false
  },
  "likely-8bcb5f3d2967e03c": {
    "title": "Purim: The Purim Seudah Must Be During the Day",
    "category": "Halacha",
    "series": "Purim",
    "aliases": "",
    "review": false
  },
  "likely-ecf66d76e68fbfb0": {
    "title": "Purim: Timing the Seudah and Davening Mincha",
    "category": "Halacha",
    "series": "Purim",
    "aliases": "",
    "review": false
  },
  "likely-f6a9adfe24e63be8": {
    "title": "Purim: Ad D’Lo Yada: Different Approaches to Drinking",
    "category": "Halacha",
    "series": "Purim",
    "aliases": "",
    "review": false
  },
  "likely-jacobson-video-benyamin-1": {
    "title": "Benyamin 1 — Video, Subject Requires Review",
    "category": "Other / Review",
    "series": null,
    "aliases": "",
    "review": true
  },
  "likely-jacobson-video-benyamin-2": {
    "title": "Benyamin 2 — Video, Subject Requires Review",
    "category": "Other / Review",
    "series": null,
    "aliases": "",
    "review": true
  },
  "likely-jacobson-video-benyomin-5": {
    "title": "Benyomin 5 — Video, Subject Requires Review",
    "category": "Other / Review",
    "series": null,
    "aliases": "",
    "review": true
  },
  "likely-jacobson-video-benyomin-6": {
    "title": "Benyomin 6 — Video, Subject Requires Review",
    "category": "Other / Review",
    "series": null,
    "aliases": "",
    "review": true
  }
};

const list = document.querySelector('#list');
const search = document.querySelector('#search');
const year = document.querySelector('#year');
const sort = document.querySelector('#sort');
const count = document.querySelector('#count');
let category = document.querySelector('#category');
if (!category) {
  const controls = document.querySelector('.controls');
  if (controls) {
    const label = document.createElement('label');
    label.className = 'subject-control';
    label.textContent = 'Study subject';
    category = document.createElement('select');
    category.id = 'category';
    label.appendChild(category);
    controls.insertBefore(label, controls.children[1] || null);
  }
}
const categoryLabels = ['Mussar — Mesillat Yesharim (Path of the Just)', 'Mussar — Other', 'Parsha / Weekly Sedra', 'Gemara / Talmud', 'Halacha', 'Hashkafa / Jewish Thought', 'Other / Review'];
const getTitle = item => item.displayTitle || item.title;
const isMussar = item => item.category && item.category.startsWith('Mussar —');
const isCategory = (item, key) => {
  if (!key || key === 'all') return true;
  if (key === 'all-mussar') return isMussar(item) || (item.also || []).includes('Mussar — Other');
  if (key === 'book-chovot') return (item.series || '').startsWith('Chovot Halevavot');
  if (key === 'book-shaarei') return (item.series || '').startsWith('Shaarei Teshuvah');
  if (key === 'review-needed') return !!item.review;
  return item.category === key || (item.also || []).includes(key);
};
let lectures = [];

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const getYear = value => String(value ?? '').match(/\b(?:19|20)\d{2}\b/)?.[0] || 'undated';
const isVideo = url => /\.(?:mp4|mov|mkv|avi|wmv|webm|m4v|mpg|mpeg|vob|mts|m2ts)(?:\?|$)/i.test(url || '');

function normalizeLikely(item, index) {
  const foundYear = getYear(item.path);
  return {
    n: 55 + index,
    id: `likely-${item.id}`,
    filename: item.filename,
    text: '',
    title: item.filename,
    summary: 'Machine transcript and summary; attribution requires human review.',
    duration: Number(item.duration_seconds) || 0,
    date: foundYear === 'undated' ? '' : foundYear,
    year: foundYear,
    audio: item.media.replace(/\.wma$/i, '.mp3'),
    transcript: item.transcript ? `g-raid4-likely/${item.transcript}` : null,
    summaryUrl: item.summary ? `g-raid4-likely/${item.summary}` : null,
    path: item.path,
    unverified: true
  };
}

function withTopic(item) {
  const topic = typeof ARCHIVE_TOPICS !== 'undefined' ? ARCHIVE_TOPICS[item.id] : null;
  return topic ? {...item, displayTitle: topic.title, category: topic.category, series: topic.series, aliases: topic.aliases, review: topic.review, also: topic.also || []} : item;
}

function initCategories() {
  if (!category) return;
  const audioRows = lectures.filter(item => !isVideo(item.audio));
  category.innerHTML = '<option value="all">All subjects (' + audioRows.length + ')</option>' +
    '<option value="all-mussar">All Mussar (' + audioRows.filter(item => isCategory(item,'all-mussar')).length + ')</option>' +
    categoryLabels.map(label => '<option value="' + esc(label) + '">' + esc(label) + ' (' + audioRows.filter(item => isCategory(item,label)).length + ')</option>').join('') +
    '<optgroup label="Other Mussar books">' + [['book-chovot','Chovot Halevavot (Duties of the Heart)'], ['book-shaarei','Shaarei Teshuvah (Gates of Repentance)']].map(([key,label]) => '<option value="' + key + '">' + esc(label) + ' (' + audioRows.filter(item => isCategory(item,key)).length + ')</option>').join('') + '</optgroup>' +
    '<option value="review-needed">Topics needing review (' + audioRows.filter(item => item.review).length + ')</option>';
}

function sourceLabel(item) {
  const titles = [item.title, item.source_audio || item.filename].filter(Boolean);
  return Array.from(new Set(titles)).join(' · ');
}

function subjectLabel(item) {
  if (!item.category) return '';
  return '<p class="subject-label"><span class="subject-chip">' + esc(item.category) + '</span>' + (item.review ? ' <span class="review-note">Topic needs review</span>' : '') + '</p>';
}

function player(item) {
  const title = esc(getTitle(item));
  const source = esc(item.audio);
  if (isVideo(item.audio)) return `<video controls preload="none" src="${source}" aria-label="Play ${title}"></video>`;
  return `<audio controls preload="none" src="${source}" aria-label="Play ${title}"></audio>`;
}

function render() {
  const query = search.value.trim().toLocaleLowerCase();
  let rows = lectures.filter(item => {
    const yearMatch = year.value === 'all' || (year.value === 'likely' ? item.unverified : item.year === year.value);
    const searchable = [getTitle(item), item.title, item.category, item.series, item.aliases, ...(item.also || []), item.summary, item.text, item.filename, item.source_audio, item.path].join(' ').toLocaleLowerCase();
    return !isVideo(item.audio) && yearMatch && isCategory(item, category?.value) && (!query || searchable.includes(query));
  });
  if (sort.value === 'title') rows.sort((a, b) => getTitle(a).localeCompare(getTitle(b)));
  if (sort.value === 'short') rows.sort((a, b) => a.duration - b.duration);
  if (sort.value === 'new') rows.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  count.textContent = `${rows.length} of ${lectures.filter(item => !isVideo(item.audio)).length} audio recordings`;
  list.innerHTML = rows.length ? rows.map((item, index) => `<article class="lecture${item.unverified ? ' unverified' : ''}" id="${esc(item.id)}">
    <span class="number">${String(index + 1).padStart(2, '0')}</span>
    <div>
      <p class="meta">${esc(item.date || 'Undated')} · ${(item.duration / 60).toFixed(1)} min${item.unverified ? ' · Likely attribution' : ''}</p>
      ${subjectLabel(item)}
      <h3>${item.url ? `<a href="${esc(item.url)}">${esc(getTitle(item))}</a>` : esc(getTitle(item))}${item.unverified ? ' <span class="question" title="Likely attribution; not verified">?</span>' : ''}</h3>
      <p class="archive-title">Original archive entry: ${esc(sourceLabel(item))}</p>
      <p>${esc(item.summary)}</p>
      <p class="resource-links">
        ${item.url ? `<a class="read-link" href="${esc(item.url)}">Open lecture & full transcript ↗</a>` : ''}
        ${item.transcript ? `<a class="read-link" href="${esc(item.transcript)}" target="_blank" rel="noopener">Read transcript ↗</a>` : ''}
        ${item.summaryUrl ? `<a class="read-link" href="${esc(item.summaryUrl)}" target="_blank" rel="noopener">Read summary ↗</a>` : ''}
      </p>
    </div>
    ${player(item)}
  </article>`).join('') : '<div class="empty"><h3>No matching recordings</h3><p>Try another search, subject or year.</p><button id="reset">Clear filters</button></div>';
  document.querySelector('#reset')?.addEventListener('click', () => { search.value = ''; year.value = 'all'; if (category) category.value = 'all'; render(); });
}

[search, year, sort, category].filter(Boolean).forEach(element => element.addEventListener(element === search ? 'input' : 'change', render));
document.addEventListener('play', event => {
  if (!['AUDIO', 'VIDEO'].includes(event.target.tagName)) return;
  document.querySelectorAll('audio, video').forEach(media => { if (media !== event.target) media.pause(); });
}, true);

Promise.all([
  fetch('lectures.json?v=20261109').then(response => { if (!response.ok) throw Error('Could not load curated index'); return response.json(); }),
  fetch('g-raid4-likely/catalog.json?v=20261201dedup').then(response => { if (!response.ok) throw Error('Could not load likely index'); return response.json(); })
]).then(([curated, likely]) => {
  lectures = [...curated.map(item => ({...item, unverified: false})), ...likely.map(normalizeLikely)].map(withTopic);
  initCategories();
  renderVideos();
  render();
}).catch(error => {
  count.textContent = 'Collection unavailable';
  list.innerHTML = `<p>The collection index could not load (${esc(error.message)}). Please reload the page.</p>`;
});

function renderVideos() {
  const items = lectures.filter(item => isVideo(item.audio));
  document.querySelector('#videoCount').textContent = items.length;
  document.querySelector('#videoGallery').innerHTML = items.map((item, index) => {
    const key = item.id.replace(/^likely-/, '');
    const title = 'Video ' + (index + 1) + ' · ' + (item.displayTitle || item.title.replace(/\.[^.]+$/, ''));
    return `<article class="video-card" id="${esc(item.id)}"><h3>${esc(title)}${item.unverified ? ' <span class="question" title="Likely attribution; not verified">?</span>' : ''}</h3>${subjectLabel(item)}<p class="meta">${Math.round(item.duration / 60) + ' min'}</p><p class="archive-title">Original archive entry: ${esc(sourceLabel(item))}</p><video controls playsinline preload="none" poster="images/video-posters/${esc(key)}.jpg" aria-label="${esc(title)}"><source src="${esc(item.audio)}" type="video/mp4"></video><button class="watch-video" type="button">▶ Watch video</button><p class="video-status" aria-live="polite"></p><p class="resource-links"><a href="${esc(item.audio)}" target="_blank" rel="noopener">Open video separately ↗</a>${item.transcript ? `<a href="${esc(item.transcript)}" target="_blank" rel="noopener">Read transcript →</a>` : ''}${item.summaryUrl ? `<a href="${esc(item.summaryUrl)}" target="_blank" rel="noopener">Read summary →</a>` : ''}</p></article>`;
  }).join('');
  document.querySelectorAll('.video-card').forEach(card => {
    const video = card.querySelector('video');
    const button = card.querySelector('.watch-video');
    const status = card.querySelector('.video-status');
    button.addEventListener('click', () => {
      status.textContent = 'Loading video…';
      video.play().catch(() => { status.textContent = 'Unable to start here. Try the player’s Play control or open the video separately.'; });
    });
    video.addEventListener('waiting', () => { status.textContent = 'Loading video…'; });
    video.addEventListener('playing', () => { status.textContent = ''; button.hidden = true; });
    video.addEventListener('pause', () => { button.hidden = false; button.textContent = '▶ Continue watching'; });
    video.addEventListener('error', () => { status.textContent = 'Unable to load the video. Please try “Open video separately” below.'; });
  });
}
