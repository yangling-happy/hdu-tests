<div align="center">

# 💻 杭州电子科技大学计算机学院（CS）期末复习与课程传送门

**面向杭电计算机学院（计算机科学与技术 / 软件工程 / 物联网工程 / 计科英才班）的大一至大四全周期期末真题、复习笔记、实验课设与考研导航**

![School](https://img.shields.io/badge/适用学院-计算机学院%20%28计科%20%7C%20软工%20%7C%20物联网%20%7C%20英才班%29-blue?style=flat-square)
![Scope](https://img.shields.io/badge/覆盖阶段-大一至大四%20%2B%20考研复试-brightgreen?style=flat-square)
![Verified](https://img.shields.io/badge/全量核验-2026--12--24-informational?style=flat-square)

</div>

> 🏠 返回全校总传送门：[README.md](../README.md) ｜ 📄 只找期末试卷/往年真题：[docs/exams.md](exams.md) ｜ 🎯 全校单门课程速查：[docs/courses.md](courses.md) ｜ 🔍 链接体检：`python3 scripts/verify_links.py`

---

## 🧭 快速导航

- [一、计院必看综合大仓与组织入口](#一计院必看综合大仓与组织入口)
- [二、计院开源讲义、英才班选课与生存指南](#二计院开源讲义英才班选课与生存指南)
- [三、按学年与培养方案直达（大仓子目录 + 专项仓库）](#三按学年与培养方案直达大仓子目录--专项仓库)
  - [3.1 大一：数理公共基础与编程入门](#31-大一数理公共基础与编程入门)
  - [3.2 大二：数据结构、数电、计组与概率论](#32-大二数据结构数电计组与概率论)
  - [3.3 大三：操作系统、计网、数据库、编译原理、算法与软工](#33-大三操作系统计网数据库编译原理算法与软工)
  - [3.4 大三/大四方向选修：AI / 图形学 / 体系结构 / 安全 / Web / 物联网](#34-大三大四方向选修ai--图形学--体系结构--安全--web--物联网)
- [四、大四升学与毕业：考研复试 / 毕设模板 / 选课工具](#四大四升学与毕业考研复试--毕设模板--选课工具)
  - [4.1 杭电计算机考研与复试](#41-杭电计算机考研与复试)
  - [4.2 毕业论文、实验报告与答辩 PPT 模板](#42-毕业论文实验报告与答辩-ppt-模板)
  - [4.3 计院高频实用工具](#43-计院高频实用工具)
- [五、按单科只拉一个目录的 Git 速查命令](#五按单科只拉一个目录的-git-速查命令)

---

## 一、计院必看综合大仓与组织入口

> 🏛️ **首要聚合组织**：**[github.com/HDU-Course](https://github.com/HDU-Course)** —— 集中维护了杭电计院最核心的期末真题库、大作业库与实践课 Lab 库。

| 仓库传送门 | Star | 最近更新 | 标签 | 内容说明 |
| --- | ---: | :---: | --- | --- |
| **[FengGuanxi/HDU-Experience](https://github.com/FengGuanxi/HDU-Experience)** | 902 ★ | 2026-12 | `试卷/真题` `复习笔记` `课件PPT` `攻略/Wiki` | 杭电最高星综合资料仓，学习/ 目录涵盖 58 门公共课与工科/计算机核心课资料，杂项/ 含选课、免听、奖学金等校内文档。 |
| **[HDU-Course/H-HDU](https://github.com/HDU-Course/H-HDU)** | 304 ★ | 2024-06 | `试卷/真题` `复习笔记` `课件PPT` | 覆盖计算机、通信与网安 25 门课的期末复习提纲、练习题、PPT 与历年试卷。 |
| **[HDU-Course/HDU-FinalExamPaper](https://github.com/HDU-Course/HDU-FinalExamPaper)** | 236 ★ | 2026-01 | `试卷/真题` | HDU-Course 组织核心真题库，收录 11 门计算机核心课期末考卷及圣光机部分试卷。 |
| **[xiao-jay/HDU_data](https://github.com/xiao-jay/HDU_data)** | 145 ★ | 2025-01 | `试卷/真题` `实验/课设` `课件PPT` | 43 个目录的大型资料库，涵盖公共基础课、计科专业课、实验报告、期末试卷及 Honor_College（卓院大一至大三）。 |
| **[HDU-Course/hdu-term-project-helper](https://github.com/HDU-Course/hdu-term-project-helper)** | 46 ★ | 2021-06 | `实验/课设` | 计算机学院 23 门课程大作业与实践项目参考（数据结构、OS、编译、计组、计网、DB、毛概/马原/近代史等）。 |
| **[HDU-Course/HDU-Final-Exam](https://github.com/HDU-Course/HDU-Final-Exam)** | 46 ★ | 2020-06 | `试卷/真题` `题库/刷题` `含网盘` | 19 门低年级公共基础课期末复习资料库（高数上下、线代、大物、思修、近代史、心理题库、运筹学等）。 |
| **[ClericYi/HDU](https://github.com/ClericYi/HDU)** | 43 ★ | 2020-09 | `复习笔记` | 面向考前预习与突击的 Markdown 笔记与资料（离散、计组、计网、数电、大物、软工、工程经济学、项目管理等）。 |
| **[imba-tjd/HDUHomework](https://github.com/imba-tjd/HDUHomework)**<br>🌐 [在线访问](https://imba-tjd.github.io/HDUHomework/) | 31 ★ | 2025-12 | `课件PPT` `实验/课设` `在线站点` | 19 个目录的课件、作业与课设合集（算法、OS、计组、计网、DB、Oracle、Linux、软工、工程经济学等）。 |
| **[Fo01/Hduer-Help-Hduer](https://github.com/Fo01/Hduer-Help-Hduer)** | 30 ★ | 2023-02 | `试卷/真题` `课件PPT` `复习笔记` | 24 门课的共享资料库，覆盖高数1/2、线代、概率论、离散、工程数学、大物2、工程图学、英语、计组、计网、近代史等。 |
| **[JackChanel/HDU_QuickLearner](https://github.com/JackChanel/HDU_QuickLearner)** | 13 ★ | 2023-02 | `复习笔记` | 期中期末速成笔记库（附防图裂 PDF 版），涵盖大物下、数据库原理、数据结构、毛概上、Web 前端、项目管理。 |
| **[JJJerryKing/hdu](https://github.com/JJJerryKing/hdu)** | 8 ★ | 2024-08 | `试卷/真题` `课件PPT` | 13 门计算机基础与专业课期末试卷与课件（高数上下、大物上下、线代、概率论、离散、C、Java、数电、DS、DB、计组）。 |
| **[oyiadin/Schoolworks](https://github.com/oyiadin/Schoolworks)** | 15 ★ | 2020-05 | `实验/课设` | 计科多门专业课代码归档（程设、数据结构、C++、OS、编译原理）。 |
| **[whoKnowsss/Hdu_Study](https://github.com/whoKnowsss/Hdu_Study)** | 5 ★ | 2018-01 | `课件PPT` `实验/课设` | 按大一下、大二上、大二下整理的 C、C#、JavaWeb、数据库、数据结构、OS 与计组 FPGA 资料。 |
| **[Cookiesukaze/hdu_homework_store](https://github.com/Cookiesukaze/hdu_homework_store)** | 4 ★ | 2024-07 | `试卷/真题` `实验/课设` `攻略/Wiki` | 21 级计科部分科目资料：含计组往年卷、OS/NLP 实验、软件开发实践与选课推荐。 |
| **[HDU-Course/HDU-CSLab](https://github.com/HDU-Course/HDU-CSLab)** | 3 ★ | 2021-12 | `实验/课设` | HDU-Course 组织实践课合集：编译原理、数据结构、数字电路、操作系统四大 Lab。 |
| **[Dion6850/HDU-fuxiziyong](https://github.com/Dion6850/HDU-fuxiziyong)** | 2 ★ | 2024-07 | `复习笔记` | 自归纳 8 门课期末复习笔记：含稀缺的工科数学分析，以及大物、线代、离散、算法、计组、计网、近代史。 |
| **[kusoxing/HDU-exam](https://github.com/kusoxing/HDU-exam)** | 2 ★ | 2019-01 | `试卷/真题` | 计算机专业课往年试卷（操作系统、编译原理、计算机网络、软件工程、Java EE）。 |
| **[WangYifan321/HDU-finally-exam](https://github.com/WangYifan321/HDU-finally-exam)** | 1 ★ | 2021-07 | `试卷/真题` `复习笔记` `实验/课设` | 6 门课期末复习资料：操作系统、概率论、毛概、计组、计组实验报告、软件工程。 |
| **[themis-libra/computer-course-design](https://github.com/themis-libra/computer-course-design)** | 0 ★ | 2024-04 | `实验/课设` | 杭电多门计算机课设合集（SimpleFS、SysY 词法/语法、A*、哈夫曼编码、校园周游、约瑟夫环等 17 项）。 |
| **[ChenSiny/Hdu_Course_Record](https://github.com/ChenSiny/Hdu_Course_Record)** | 0 ★ | 2026-02 | `复习笔记` `课件PPT` `实验/课设` | 2023 级网安/计科 14 门课理论+实验全记录（含 OS、DS、数电、计组、计网、AI、密码学、思政、项目管理 + 23 级培养方案）。 |
| **[kiramyby/HDU-MTs](https://github.com/kiramyby/HDU-MTs)** | 0 ★ | 2025-12 | `复习笔记` `实验/课设` | 7 门计算机课程学习资料（C、Java、CSAPP、数据结构、数据库、云计算、深度学习）。 |
| **[sleepyhead555/HDU_yxx](https://github.com/sleepyhead555/HDU_yxx)** | 0 ★ | 2026-07 | `复习笔记` `试卷/真题` | 2026 年整理的数据库与计算机组成原理期末复习资料。 |

---

## 二、计院开源讲义、英才班选课与生存指南

| 仓库传送门 | Star | 最近更新 | 标签 | 内容说明 |
| --- | ---: | :---: | --- | --- |
| **[camera-2018/hdu-cs-wiki](https://github.com/camera-2018/hdu-cs-wiki)**<br>🌐 [在线访问](https://hdu-cs.wiki) | 267 ★ | 2026-11 | `在线站点` `攻略/Wiki` `复习笔记` | HDU 计算机科学讲义（计科协、孵化器、SRT、杭电助手、Vidar-Team 协办），含生存指南、GPA 解读、课程合集与技术路线。国内镜像：[cn.hdu-cs.wiki](https://cn.hdu-cs.wiki/)。 |
| **[HDU-CSHonor/CSHonor-Courses](https://github.com/HDU-CSHonor/CSHonor-Courses)**<br>🌐 [在线访问](https://hdu-cshonor.github.io/CSHonor-Courses/) | 1 ★ | 2023-07 | `在线站点` `攻略/Wiki` | 杭电计算机科学英才班选课与学习指南在线站点。 |
| **[TNHTH/hdu-survival-manual](https://github.com/TNHTH/hdu-survival-manual)** | 1 ★ | 2026-10 | `攻略/Wiki` | 杭州电子科技大学本科生存手册（2026-03 版原文整理与精炼总结：选课、课程替代、转专业、绩点、保研等）。 |
| **[Lacia-L/hdu-study-site](https://github.com/Lacia-L/hdu-study-site)**<br>🌐 [在线访问](https://lacia-l.github.io/hdu-study-site/) | 0 ★ | 2026-12 | `在线站点` `题库/刷题` `攻略/Wiki` | 基于 2025 级全校本科教学大纲整理的纯静态交互式学习站，支持按学院/专业查看培养计划、分章练习与错题集。 |
| **[hduhelp/hdu-wiki](https://github.com/hduhelp/hdu-wiki)** | 8 ★ | 2025-11 | `攻略/Wiki` | 杭电助手维护的杭电校园百科 Markdown 源码库（新生篇、学习篇、技能篇、就业考研篇、杭电地图等 9 大模块）。 |
| **[moonsilver-1/hdu-wiki-frontend](https://github.com/moonsilver-1/hdu-wiki-frontend)** | 7 ★ | 2026-10 | `攻略/Wiki` | 新一代 HDU Wiki 开源项目源码，配套安卓离线 App 与桌面端。 |

---

## 三、按学年与培养方案直达（大仓子目录 + 专项仓库）

> 💡 下方按杭电计算机学院常见修读顺序排列；每门课均列出**综合大仓的精确子目录直达链接**以及**高星或 2025–2026 最新的单科实验/笔记仓库**。

### 3.1 大一：数理公共基础与编程入门

#### 高等数学 / 工科数学分析 & 线性代数

- [FengGuanxi/HDU-Experience → 高等数学](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6)
- [FengGuanxi/HDU-Experience → 线性代数](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E7%BA%BF%E6%80%A7%E4%BB%A3%E6%95%B0)
- [HDU-Course/H-HDU → 高数](https://github.com/HDU-Course/H-HDU/tree/master/%E9%AB%98%E6%95%B0)
- [HDU-Course/H-HDU → 线性代数](https://github.com/HDU-Course/H-HDU/tree/master/%E7%BA%BF%E6%80%A7%E4%BB%A3%E6%95%B0)
- [HDU-Course/HDU-Final-Exam → 高等数学上](https://github.com/HDU-Course/HDU-Final-Exam/tree/master/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6%E4%B8%8A)
- [HDU-Course/HDU-Final-Exam → 高等数学下](https://github.com/HDU-Course/HDU-Final-Exam/tree/master/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6%E4%B8%8B)
- [HDU-Course/HDU-Final-Exam → 线性代数](https://github.com/HDU-Course/HDU-Final-Exam/tree/master/%E7%BA%BF%E6%80%A7%E4%BB%A3%E6%95%B0)
- [xiao-jay/HDU_data → 数学（高数，离散，线代）](https://github.com/xiao-jay/HDU_data/tree/master/%E6%95%B0%E5%AD%A6%EF%BC%88%E9%AB%98%E6%95%B0%EF%BC%8C%E7%A6%BB%E6%95%A3%EF%BC%8C%E7%BA%BF%E4%BB%A3%EF%BC%89)
- [Fo01/Hduer-Help-Hduer → 高等数学1](https://github.com/Fo01/Hduer-Help-Hduer/tree/main/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A61)
- [Fo01/Hduer-Help-Hduer → 高等数学2](https://github.com/Fo01/Hduer-Help-Hduer/tree/main/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A62)
- [Fo01/Hduer-Help-Hduer → 线性代数](https://github.com/Fo01/Hduer-Help-Hduer/tree/main/%E7%BA%BF%E6%80%A7%E4%BB%A3%E6%95%B0)
- [JJJerryKing/hdu → 高等数学上](https://github.com/JJJerryKing/hdu/tree/main/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6%E4%B8%8A)
- [JJJerryKing/hdu → 高等数学下](https://github.com/JJJerryKing/hdu/tree/main/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6%E4%B8%8B)
- [JJJerryKing/hdu → 线性代数](https://github.com/JJJerryKing/hdu/tree/main/%E7%BA%BF%E6%80%A7%E4%BB%A3%E6%95%B0)
- [Dion6850/HDU-fuxiziyong → 工科数学分析](https://github.com/Dion6850/HDU-fuxiziyong/tree/main/%E5%B7%A5%E7%A7%91%E6%95%B0%E5%AD%A6%E5%88%86%E6%9E%90)
- [Dion6850/HDU-fuxiziyong → 线性代数](https://github.com/Dion6850/HDU-fuxiziyong/tree/main/%E7%BA%BF%E6%80%A7%E4%BB%A3%E6%95%B0)

- **[myhsia/WeYoung](https://github.com/myhsia/WeYoung)** — 杭电数学、物理及工科历史期中/期末试卷归档
- **[zrx-11/odes-from-scratch](https://github.com/zrx-11/odes-from-scratch)**（[在线站](https://zrx-11.github.io/odes-from-scratch/)）— 《常微分方程》23 章交互式从零推导复习页

#### 离散数学

- [FengGuanxi/HDU-Experience → 离散数学](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E7%A6%BB%E6%95%A3%E6%95%B0%E5%AD%A6)
- [HDU-Course/H-HDU → 离散数学](https://github.com/HDU-Course/H-HDU/tree/master/%E7%A6%BB%E6%95%A3%E6%95%B0%E5%AD%A6)
- [xiao-jay/HDU_data → 数学（高数，离散，线代）](https://github.com/xiao-jay/HDU_data/tree/master/%E6%95%B0%E5%AD%A6%EF%BC%88%E9%AB%98%E6%95%B0%EF%BC%8C%E7%A6%BB%E6%95%A3%EF%BC%8C%E7%BA%BF%E4%BB%A3%EF%BC%89)
- [Fo01/Hduer-Help-Hduer → 离散数学](https://github.com/Fo01/Hduer-Help-Hduer/tree/main/%E7%A6%BB%E6%95%A3%E6%95%B0%E5%AD%A6)
- [JJJerryKing/hdu → 离散数学](https://github.com/JJJerryKing/hdu/tree/main/%E7%A6%BB%E6%95%A3%E6%95%B0%E5%AD%A6)
- [Dion6850/HDU-fuxiziyong → 离散数学](https://github.com/Dion6850/HDU-fuxiziyong/tree/main/%E7%A6%BB%E6%95%A3%E6%95%B0%E5%AD%A6)

- **[ClericYi/HDU](https://github.com/ClericYi/HDU)** — 仓库根目录含 `离散数学.md` 考前知识点速览笔记

#### 大学物理 & 大学物理实验

- [FengGuanxi/HDU-Experience → 大学物理](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E5%A4%A7%E5%AD%A6%E7%89%A9%E7%90%86)
- [xiao-jay/HDU_data → 大学物理](https://github.com/xiao-jay/HDU_data/tree/master/%E5%A4%A7%E5%AD%A6%E7%89%A9%E7%90%86)
- [xiao-jay/HDU_data → 大学物理2](https://github.com/xiao-jay/HDU_data/tree/master/%E5%A4%A7%E5%AD%A6%E7%89%A9%E7%90%862)
- [xiao-jay/HDU_data → 大物实验](https://github.com/xiao-jay/HDU_data/tree/master/%E5%A4%A7%E7%89%A9%E5%AE%9E%E9%AA%8C)
- [HDU-Course/HDU-Final-Exam → 大学物理](https://github.com/HDU-Course/HDU-Final-Exam/tree/master/%E5%A4%A7%E5%AD%A6%E7%89%A9%E7%90%86)
- [HDU-Course/HDU-Final-Exam → 大物实验](https://github.com/HDU-Course/HDU-Final-Exam/tree/master/%E5%A4%A7%E7%89%A9%E5%AE%9E%E9%AA%8C)
- [HDU-Course/hdu-term-project-helper → 大学物理实验B](https://github.com/HDU-Course/hdu-term-project-helper/tree/main/%E5%A4%A7%E5%AD%A6%E7%89%A9%E7%90%86%E5%AE%9E%E9%AA%8CB)
- [JJJerryKing/hdu → 大学物理上](https://github.com/JJJerryKing/hdu/tree/main/%E5%A4%A7%E5%AD%A6%E7%89%A9%E7%90%86%E4%B8%8A)
- [JJJerryKing/hdu → 大学物理下](https://github.com/JJJerryKing/hdu/tree/main/%E5%A4%A7%E5%AD%A6%E7%89%A9%E7%90%86%E4%B8%8B)
- [JackChanel/HDU_QuickLearner → 大物下](https://github.com/JackChanel/HDU_QuickLearner/tree/main/%E5%A4%A7%E7%89%A9%E4%B8%8B)
- [ClericYi/HDU → 大学物理](https://github.com/ClericYi/HDU/tree/master/%E5%A4%A7%E5%AD%A6%E7%89%A9%E7%90%86)

- **[myhsia/WeYoung](https://github.com/myhsia/WeYoung)** — 含 2023–2024 大学物理1/普通物理期中期末真题 PDF
- **[ChrisChan114514/HDU-HC-OSP-CollegePhysicsH](https://github.com/ChrisChan114514/HDU-HC-OSP-CollegePhysicsH)** — 大学物理 1(H)/2(H) 期末考试资料
- **[ChrisChan114514/HDU-PhysicsExperiments2-H-](https://github.com/ChrisChan114514/HDU-PhysicsExperiments2-H-)** — 大学物理实验 2(H) 12 个实验完整开源报告（20★）
- **[moment-NEW/HDU-PHYS](https://github.com/moment-NEW/HDU-PHYS)** — 大物实验 Excel 数据处理与报告模板

#### C 语言 / C++ / 程序设计实践 & 计算机导论

- [FengGuanxi/HDU-Experience → C语言](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/C%E8%AF%AD%E8%A8%80)
- [FengGuanxi/HDU-Experience → C++](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/C%2B%2B)
- [HDU-Course/H-HDU → C语言](https://github.com/HDU-Course/H-HDU/tree/master/C%E8%AF%AD%E8%A8%80)
- [HDU-Course/H-HDU → C++](https://github.com/HDU-Course/H-HDU/tree/master/C%2B%2B)
- [HDU-Course/H-HDU → 程序设计实训](https://github.com/HDU-Course/H-HDU/tree/master/%E7%A8%8B%E5%BA%8F%E8%AE%BE%E8%AE%A1%E5%AE%9E%E8%AE%AD)
- [HDU-Course/HDU-FinalExamPaper → C++](https://github.com/HDU-Course/HDU-FinalExamPaper/tree/main/C%2B%2B)
- [HDU-Course/HDU-Final-Exam → C语言](https://github.com/HDU-Course/HDU-Final-Exam/tree/master/C%E8%AF%AD%E8%A8%80)
- [HDU-Course/HDU-Final-Exam → c++](https://github.com/HDU-Course/HDU-Final-Exam/tree/master/c%2B%2B)
- [HDU-Course/hdu-term-project-helper → 计算机导论](https://github.com/HDU-Course/hdu-term-project-helper/tree/main/%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%AF%BC%E8%AE%BA)
- [HDU-Course/hdu-term-project-helper → 程设基础课设](https://github.com/HDU-Course/hdu-term-project-helper/tree/main/%E7%A8%8B%E5%BA%8F%E8%AE%BE%E8%AE%A1%E5%9F%BA%E7%A1%80%E8%AF%BE%E7%A8%8B%E8%AE%BE%E8%AE%A1%E5%AE%9E%E8%B7%B5%EF%BC%9A%E5%9B%BE%E4%B9%A6%E4%BF%A1%E6%81%AF%E7%AE%A1%E7%90%86%E7%B3%BB%E7%BB%9F)
- [xiao-jay/HDU_data → 编程语言（C，java，python）](https://github.com/xiao-jay/HDU_data/tree/master/%E7%BC%96%E7%A8%8B%E8%AF%AD%E8%A8%80%EF%BC%88C%EF%BC%8Cjava%EF%BC%8Cpython%EF%BC%89)
- [xiao-jay/HDU_data → 程序设计课程实践](https://github.com/xiao-jay/HDU_data/tree/master/%E7%A8%8B%E5%BA%8F%E8%AE%BE%E8%AE%A1%E8%AF%BE%E7%A8%8B%E5%AE%9E%E8%B7%B5)
- [Fo01/Hduer-Help-Hduer → C语言程序设计](https://github.com/Fo01/Hduer-Help-Hduer/tree/main/C%E8%AF%AD%E8%A8%80%E7%A8%8B%E5%BA%8F%E8%AE%BE%E8%AE%A1)
- [Fo01/Hduer-Help-Hduer → C语言课程设计](https://github.com/Fo01/Hduer-Help-Hduer/tree/main/C%E8%AF%AD%E8%A8%80%E8%AF%BE%E7%A8%8B%E8%AE%BE%E8%AE%A1)
- [JJJerryKing/hdu → C语言](https://github.com/JJJerryKing/hdu/tree/main/C%E8%AF%AD%E8%A8%80)
- [kiramyby/HDU-MTs → C_Program](https://github.com/kiramyby/HDU-MTs/tree/main/C_Program)

- **[octay/program_practice_hdu](https://github.com/octay/program_practice_hdu)** — 杭电程序设计实践 1–7 + 期末大作业（6★）
- **[Lycoiref/C-Idiom-Game](https://github.com/Lycoiref/C-Idiom-Game)** — 杭电 C 语言程序设计实践期末大作业：成语连连看
- **[GXinnnnnn/Link-Link-bronya](https://github.com/GXinnnnnn/Link-Link-bronya)** — 2026 C++ / EasyX 杭电连连看课程大作业与文档

#### 思政课（马原 / 毛概 / 近代史 / 思修 / 军事理论）& 大学英语

- [FengGuanxi/HDU-Experience → 马原](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E9%A9%AC%E5%8E%9F)
- [FengGuanxi/HDU-Experience → 毛概](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E6%AF%9B%E6%A6%82)
- [FengGuanxi/HDU-Experience → 近代史纲要](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E8%BF%91%E4%BB%A3%E5%8F%B2%E7%BA%B2%E8%A6%81)
- [HDU-Course/HDU-FinalExamPaper → 毛概](https://github.com/HDU-Course/HDU-FinalExamPaper/tree/main/%E6%AF%9B%E6%A6%82)
- [HDU-Course/HDU-Final-Exam → 思修](https://github.com/HDU-Course/HDU-Final-Exam/tree/master/%E6%80%9D%E4%BF%AE)
- [HDU-Course/HDU-Final-Exam → 近代史](https://github.com/HDU-Course/HDU-Final-Exam/tree/master/%E8%BF%91%E4%BB%A3%E5%8F%B2)
- [HDU-Course/HDU-Final-Exam → 大学军事](https://github.com/HDU-Course/HDU-Final-Exam/tree/master/%E5%A4%A7%E5%AD%A6%E5%86%9B%E4%BA%8B)
- [xiao-jay/HDU_data → 思修方面（近代史毛概马原等）](https://github.com/xiao-jay/HDU_data/tree/master/%E6%80%9D%E4%BF%AE%E6%96%B9%E9%9D%A2%EF%BC%88%E8%BF%91%E4%BB%A3%E5%8F%B2%E6%AF%9B%E6%A6%82%E9%A9%AC%E5%8E%9F%E7%AD%89%EF%BC%89)
- [ChenSiny/Hdu_Course_Record → 思政与四史](https://github.com/ChenSiny/Hdu_Course_Record/tree/main/%E6%80%9D%E6%94%BF%E4%B8%8E%E5%9B%9B%E5%8F%B2)
- [Dion6850/HDU-fuxiziyong → 中国近代史](https://github.com/Dion6850/HDU-fuxiziyong/tree/main/%E4%B8%AD%E5%9B%BD%E8%BF%91%E4%BB%A3%E5%8F%B2)

- **[ChrisChan114514/HDU-HC-OSP-Software-of-Basic-principles-of-Marxism](https://github.com/ChrisChan114514/HDU-HC-OSP-Software-of-Basic-principles-of-Marxism)** — 马原 + 近代史思政自测答题系统软件（2025 考题版）
- **[heiheiha09/HDUCS2023](https://github.com/heiheiha09/HDUCS2023)** — 计科 2023 级课程资料（含 2025-2026-2 最新马原资料）
- **[queshar/HDU-2025-2-English2-Test](https://github.com/queshar/HDU-2025-2-English2-Test)** — 大学英语 2 期末选词填空题库 + 翻译题库与刷题程序
- **[yeyeye613/hdu_memorize_words](https://github.com/yeyeye613/hdu_memorize_words)** — 杭电钉钉“我爱记单词”含 `题库.json`（9★）
- **[KimmyXYC/hdu_memorize_words](https://github.com/KimmyXYC/hdu_memorize_words)** — 杭电钉钉“我爱记单词”工具（7★）
- **[ApolloMonasa/NeoHDUWords](https://github.com/ApolloMonasa/NeoHDUWords)** — HDU 我爱记单词题库采集与自测 CLI（5★）
- **[awhg23/HDU-SNAP](https://github.com/awhg23/HDU-SNAP)** — 我爱记单词 + CET4/CET6 英语备考工具

---

### 3.2 大二：数据结构、数电、计组与概率论

#### 数据结构 & 数据结构课程实践

- [FengGuanxi/HDU-Experience → 数据结构](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E6%95%B0%E6%8D%AE%E7%BB%93%E6%9E%84)
- [HDU-Course/H-HDU → 数据结构](https://github.com/HDU-Course/H-HDU/tree/master/%E6%95%B0%E6%8D%AE%E7%BB%93%E6%9E%84)
- [HDU-Course/HDU-FinalExamPaper → 数据结构](https://github.com/HDU-Course/HDU-FinalExamPaper/tree/main/%E6%95%B0%E6%8D%AE%E7%BB%93%E6%9E%84)
- [xiao-jay/HDU_data → 数据结构](https://github.com/xiao-jay/HDU_data/tree/master/%E6%95%B0%E6%8D%AE%E7%BB%93%E6%9E%84)
- [HDU-Course/hdu-term-project-helper → 数据结构实践课](https://github.com/HDU-Course/hdu-term-project-helper/tree/main/%E6%95%B0%E6%8D%AE%E7%BB%93%E6%9E%84%E5%AE%9E%E8%B7%B5%E8%AF%BE)
- [HDU-Course/HDU-CSLab → DataStructureLab](https://github.com/HDU-Course/HDU-CSLab/tree/main/DataStructureLab)
- [JackChanel/HDU_QuickLearner → 数据结构](https://github.com/JackChanel/HDU_QuickLearner/tree/main/%E6%95%B0%E6%8D%AE%E7%BB%93%E6%9E%84)
- [JJJerryKing/hdu → 数据结构](https://github.com/JJJerryKing/hdu/tree/main/%E6%95%B0%E6%8D%AE%E7%BB%93%E6%9E%84)
- [ChenSiny/Hdu_Course_Record → 数据结构理论+实验](https://github.com/ChenSiny/Hdu_Course_Record/tree/main/%E6%95%B0%E6%8D%AE%E7%BB%93%E6%9E%84%E7%90%86%E8%AE%BA%2B%E5%AE%9E%E9%AA%8C)
- [kiramyby/HDU-MTs → data_structure](https://github.com/kiramyby/HDU-MTs/tree/main/data_structure)

- **[hjs557523/Computer-experiment-on-Data-Structure](https://github.com/hjs557523/Computer-experiment-on-Data-Structure)** — 计院《数据结构》全部上机实验代码（15★）
- **[Yang9999999/HDU-data_structure](https://github.com/Yang9999999/HDU-data_structure)** — 数据结构课程设计大作业参考（5★）
- **[JensenZhuo/HDU-Data-structure-experiments](https://github.com/JensenZhuo/HDU-Data-structure-experiments)** — 2023 数据结构实验代码（4★）
- **[C-KyS/Course_Practice_of_Data_Structure](https://github.com/C-KyS/Course_Practice_of_Data_Structure)** — 2025 数据结构课程实践代码

#### 数字电路与逻辑设计（计院重头实验课）

- [FengGuanxi/HDU-Experience → 数字电路](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E6%95%B0%E5%AD%97%E7%94%B5%E8%B7%AF)
- [HDU-Course/H-HDU → 数字电路](https://github.com/HDU-Course/H-HDU/tree/master/%E6%95%B0%E5%AD%97%E7%94%B5%E8%B7%AF)
- [HDU-Course/H-HDU → 数字逻辑电路](https://github.com/HDU-Course/H-HDU/tree/master/%E6%95%B0%E5%AD%97%E9%80%BB%E8%BE%91%E7%94%B5%E8%B7%AF)
- [HDU-Course/HDU-FinalExamPaper → 数字电路设计](https://github.com/HDU-Course/HDU-FinalExamPaper/tree/main/%E6%95%B0%E5%AD%97%E7%94%B5%E8%B7%AF%E8%AE%BE%E8%AE%A1)
- [HDU-Course/HDU-FinalExamPaper → 电路与电子学](https://github.com/HDU-Course/HDU-FinalExamPaper/tree/main/%E7%94%B5%E8%B7%AF%E4%B8%8E%E7%94%B5%E5%AD%90%E5%AD%A6)
- [HDU-Course/hdu-term-project-helper → 数电](https://github.com/HDU-Course/hdu-term-project-helper/tree/main/%E6%95%B0%E7%94%B5)
- [HDU-Course/HDU-CSLab → DigitalCircuitLab](https://github.com/HDU-Course/HDU-CSLab/tree/main/DigitalCircuitLab)
- [xiao-jay/HDU_data → 数字电路](https://github.com/xiao-jay/HDU_data/tree/master/%E6%95%B0%E5%AD%97%E7%94%B5%E8%B7%AF)
- [ClericYi/HDU → ShuDian](https://github.com/ClericYi/HDU/tree/master/ShuDian)
- [JJJerryKing/hdu → 数字电路](https://github.com/JJJerryKing/hdu/tree/main/%E6%95%B0%E5%AD%97%E7%94%B5%E8%B7%AF)
- [ChenSiny/Hdu_Course_Record → 数电理论+实验](https://github.com/ChenSiny/Hdu_Course_Record/tree/main/%E6%95%B0%E7%94%B5%E7%90%86%E8%AE%BA%2B%E5%AE%9E%E9%AA%8C)

| 仓库传送门 | Star | 最近更新 | 标签 | 内容说明 |
| --- | ---: | :---: | --- | --- |
| **[eda-lab/FPGA_DevKit_HX1006A](https://github.com/eda-lab/FPGA_DevKit_HX1006A)** | 31 ★ | 2021-02 | `实验/课设` `课件PPT` | 杭电数电/计组常用 HX1006A FPGA 开发板官方资料与约束文件。 |
| **[Zhlee0311/dc_lab](https://github.com/Zhlee0311/dc_lab)** | 26 ★ | 2025-01 | `实验/课设` | 数字电路 Lab1–Lab9 + 两个期末综合实验（数码管/出租车计费器）完整代码。 |
| **[ChrisChan114514/HDU-digital-electricity-experiment-open-source](https://github.com/ChrisChan114514/HDU-digital-electricity-experiment-open-source)** | 21 ★ | 2025-10 | `实验/课设` | 数字电路实验 1–10 完整工程文件与实验报告。 |
| **[MZhao-ouo/For_HDU_ISE_Victims](https://github.com/MZhao-ouo/For_HDU_ISE_Victims)** | 19 ★ | 2025-01 | `攻略/Wiki` `实验/课设` | 帮助 HDUer 告别老旧 ISE、顺利迁移 Vivado 完成数电/计组实验的实战指南。 |
| **[DayDayDreaming/HDU--Digital-circuit-Design](https://github.com/DayDayDreaming/HDU--Digital-circuit-Design)** | 15 ★ | 2020-12 | `实验/课设` | 数字电路课程设计实验源码参考。 |
| **[ChrisChan114514/HX1006B-MOOC-Lab](https://github.com/ChrisChan114514/HX1006B-MOOC-Lab)** | 8 ★ | 2025-11 | `实验/课设` | 2025-2026 学期数电实验 HX1006B FPGA 实验板改造与 VGA 示例工程。 |
| **[psyq55262227/hdu-digital-circuit-expriment](https://github.com/psyq55262227/hdu-digital-circuit-expriment)** | 4 ★ | 2022-06 | `实验/课设` | 计科数电基础实验 1–15 工程代码。 |
| **[2bWant2b/HDU_DC_Student_Want](https://github.com/2bWant2b/HDU_DC_Student_Want)** | 4 ★ | 2020-12 | `实验/课设` | 计院数字电路课程设计实践参考。 |
| **[WNN6231/HDU-Digital-Electronics-Experiment](https://github.com/WNN6231/HDU-Digital-Electronics-Experiment)** | 1 ★ | 2026-02 | `实验/课设` `课件PPT` | 2025 数电实验 17 项工程 + Quartus II 安装教程与教材。 |
| **[C-KyS/Digital_Circuits_Course_Design](https://github.com/C-KyS/Digital_Circuits_Course_Design)** | 1 ★ | 2025-12 | `实验/课设` | 2025 杭电数字电路设计课程实践（Lab1–13）。 |

#### 计算机组成原理 & 计组课程实践

- [FengGuanxi/HDU-Experience → 计算机组成原理](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BB%84%E6%88%90%E5%8E%9F%E7%90%86)
- [HDU-Course/H-HDU → 计算机组成原理](https://github.com/HDU-Course/H-HDU/tree/master/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BB%84%E6%88%90%E5%8E%9F%E7%90%86)
- [HDU-Course/HDU-FinalExamPaper → 计算机组成原理](https://github.com/HDU-Course/HDU-FinalExamPaper/tree/main/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BB%84%E6%88%90%E5%8E%9F%E7%90%86)
- [xiao-jay/HDU_data → 计算机组成原理(包括实验)](https://github.com/xiao-jay/HDU_data/tree/master/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BB%84%E6%88%90%E5%8E%9F%E7%90%86%28%E5%8C%85%E6%8B%AC%E5%AE%9E%E9%AA%8C%29)
- [HDU-Course/hdu-term-project-helper → 计算机组成原理](https://github.com/HDU-Course/hdu-term-project-helper/tree/main/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BB%84%E6%88%90%E5%8E%9F%E7%90%86)
- [imba-tjd/HDUHomework → ComputerOrganization](https://github.com/imba-tjd/HDUHomework/tree/master/ComputerOrganization)
- [Fo01/Hduer-Help-Hduer → 计算机组成原理](https://github.com/Fo01/Hduer-Help-Hduer/tree/main/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BB%84%E6%88%90%E5%8E%9F%E7%90%86)
- [ClericYi/HDU → 计算机组成（根目录另含 `计算机组成原理.md`）](https://github.com/ClericYi/HDU/tree/master/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BB%84%E6%88%90)
- [JJJerryKing/hdu → 计算机组成原理](https://github.com/JJJerryKing/hdu/tree/main/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BB%84%E6%88%90%E5%8E%9F%E7%90%86)
- [Cookiesukaze/hdu_homework_store → 计算机组成原理（往年卷）](https://github.com/Cookiesukaze/hdu_homework_store/tree/main/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BB%84%E6%88%90%E5%8E%9F%E7%90%86)
- [Dion6850/HDU-fuxiziyong → 计算机组成原理](https://github.com/Dion6850/HDU-fuxiziyong/tree/main/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BB%84%E6%88%90%E5%8E%9F%E7%90%86)
- [WangYifan321/HDU-finally-exam → 计组](https://github.com/WangYifan321/HDU-finally-exam/tree/main/%E8%AE%A1%E7%BB%84)
- [ChenSiny/Hdu_Course_Record → 计算机组成原理理论+实验](https://github.com/ChenSiny/Hdu_Course_Record/tree/main/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BB%84%E6%88%90%E5%8E%9F%E7%90%86%E7%90%86%E8%AE%BA%2B%E5%AE%9E%E9%AA%8C)
- [sleepyhead555/HDU_yxx → 计算机组成原理](https://github.com/sleepyhead555/HDU_yxx/tree/main/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BB%84%E6%88%90%E5%8E%9F%E7%90%86)

| 仓库传送门 | Star | 最近更新 | 标签 | 内容说明 |
| --- | ---: | :---: | --- | --- |
| **[w0nderful-yzh/comp-org-review-assistant](https://github.com/w0nderful-yzh/comp-org-review-assistant)** | 2 ★ | 2026-06 | `复习笔记` `题库/刷题` | 以 HDU 计算机组成原理课件为知识库的智能课程复习系统（含前后端与课件资料）。 |
| **[XdpCs/HDU-computer-organization](https://github.com/XdpCs/HDU-computer-organization)**<br>🌐 [在线访问](https://xdpcs.github.io/HDU-computer-organization/) | 64 ★ | 2024-04 | `实验/课设` `复习笔记` `在线站点` | 计组实验 1–10 完整代码、解析与 `note/` 笔记，提供在线文档站点。 |
| **[hjs557523/Computer-Experiment-on-the-principle-of-computer-composition](https://github.com/hjs557523/Computer-Experiment-on-the-principle-of-computer-composition)** | 45 ★ | 2020-04 | `实验/课设` | 计院《计算机组成原理》上机实验完整工程文件。 |
| **[jking412/hdu-riscv32](https://github.com/jking412/hdu-riscv32)** | 30 ★ | 2023-06 | `实验/课设` | 计组 RISC-V 32 实验代码（Lab2–Lab10）。 |
| **[liolok/HDU_CO_Guide](https://github.com/liolok/HDU_CO_Guide)** | 14 ★ | 2019-05 | `攻略/Wiki` `实验/课设` | 杭电计组课设新手图文入门指南。 |
| **[Zhlee0311/co_lab](https://github.com/Zhlee0311/co_lab)** | 13 ★ | 2024-09 | `实验/课设` | 2024 版计算机组成原理实验参考代码。 |
| **[gaga0714/HDU-COD](https://github.com/gaga0714/HDU-COD)** | 8 ★ | 2024-06 | `实验/课设` | 2024 版计组实验工程与记录。 |
| **[RwdEnvelope/Computer-Organization](https://github.com/RwdEnvelope/Computer-Organization)** | 2 ★ | 2025-06 | `实验/课设` | 2025 杭电计组实验（ALU / 寄存器堆 / 存储器 / 指令译码 / CPU10）。 |
| **[C-KyS/Principles_of_Computer_Organization_Lab](https://github.com/C-KyS/Principles_of_Computer_Organization_Lab)** | 1 ★ | 2025-11 | `实验/课设` | 2025 计组课程实践 Lab3–10（含汇编器与转移指令 CPU 设计）。 |
| **[JJJerryKing/simple-cpu](https://github.com/JJJerryKing/simple-cpu)** | 1 ★ | 2026-11 | `实验/课设` | 2026 计组实验（ALU / ARMv7 存储器 / CPU2 / CPU3 / 数据通路）。 |
| **[F-ty/hdu-new-computer-organization-labs](https://github.com/F-ty/hdu-new-computer-organization-labs)** | 0 ★ | 2026-08 | `实验/课设` | 2026 新版计组 FPGA 实验 Lab03–Lab12（含 RISC-V 汇编模拟器与分支 CPU）。 |
| **[hezlik/hdu-cpu-lab](https://github.com/hezlik/hdu-cpu-lab)** | 0 ★ | 2025-06 | `实验/课设` | 2025 计组 CPU 流水线设计实验（Chisel + DiffTest + 笔记）。 |

#### 概率论与数理统计 / Java / Python / Linux

- [FengGuanxi/HDU-Experience → 概率论](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E6%A6%82%E7%8E%87%E8%AE%BA)
- [FengGuanxi/HDU-Experience → Java](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/Java)
- [FengGuanxi/HDU-Experience → Linux系统及应用](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/Linux%E7%B3%BB%E7%BB%9F%E5%8F%8A%E5%BA%94%E7%94%A8)
- [HDU-Course/H-HDU → 概率论](https://github.com/HDU-Course/H-HDU/tree/master/%E6%A6%82%E7%8E%87%E8%AE%BA)
- [HDU-Course/HDU-FinalExamPaper → JAVA](https://github.com/HDU-Course/HDU-FinalExamPaper/tree/main/JAVA)
- [xiao-jay/HDU_data → 概率论与数理统计](https://github.com/xiao-jay/HDU_data/tree/master/%E6%A6%82%E7%8E%87%E8%AE%BA%E4%B8%8E%E6%95%B0%E7%90%86%E7%BB%9F%E8%AE%A1)
- [imba-tjd/HDUHomework → LinuxSystemAndItsApplication](https://github.com/imba-tjd/HDUHomework/tree/master/LinuxSystemAndItsApplication)
- [JJJerryKing/hdu → 概率论](https://github.com/JJJerryKing/hdu/tree/main/%E6%A6%82%E7%8E%87%E8%AE%BA)
- [JJJerryKing/hdu → Java](https://github.com/JJJerryKing/hdu/tree/main/Java)
- [kiramyby/HDU-MTs → Java_Program](https://github.com/kiramyby/HDU-MTs/tree/main/Java_Program)
- [kiramyby/HDU-MTs → csapp_program](https://github.com/kiramyby/HDU-MTs/tree/main/csapp_program)

- **[ChrisChan114514/HDU-HC-OSP-Linux-System-and-Application](https://github.com/ChrisChan114514/HDU-HC-OSP-Linux-System-and-Application)** — 《Linux 系统及应用》5 次实验完整 LaTeX 报告

---

### 3.3 大三：操作系统、计网、数据库、编译原理、算法与软工

#### 操作系统 & 操作系统课程实践

- [FengGuanxi/HDU-Experience → 操作系统](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F)
- [HDU-Course/H-HDU → 操作系统](https://github.com/HDU-Course/H-HDU/tree/master/%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F)
- [HDU-Course/HDU-FinalExamPaper → 操作系统](https://github.com/HDU-Course/HDU-FinalExamPaper/tree/main/%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F)
- [xiao-jay/HDU_data → 操作系统](https://github.com/xiao-jay/HDU_data/tree/master/%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F)
- [HDU-Course/hdu-term-project-helper → 操作系统](https://github.com/HDU-Course/hdu-term-project-helper/tree/main/%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F)
- [HDU-Course/HDU-CSLab → OperatingSystemLab](https://github.com/HDU-Course/HDU-CSLab/tree/main/OperatingSystemLab)
- [imba-tjd/HDUHomework → OperatingSystem](https://github.com/imba-tjd/HDUHomework/tree/master/OperatingSystem)
- [Cookiesukaze/hdu_homework_store → 操作系统](https://github.com/Cookiesukaze/hdu_homework_store/tree/main/%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F)
- [kusoxing/HDU-exam → 操作系统](https://github.com/kusoxing/HDU-exam/tree/master/%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F)
- [WangYifan321/HDU-finally-exam → 操作系统](https://github.com/WangYifan321/HDU-finally-exam/tree/main/%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F)
- [ChenSiny/Hdu_Course_Record → 操作系统理论+实验](https://github.com/ChenSiny/Hdu_Course_Record/tree/main/%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F%E7%90%86%E8%AE%BA%2B%E5%AE%9E%E9%AA%8C)
- [windpupil/HDU-DigitalMediaTechnology → 操作系统期末复习资料](https://github.com/windpupil/HDU-DigitalMediaTechnology/tree/main/%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F%E6%9C%9F%E6%9C%AB%E5%A4%8D%E4%B9%A0%E8%B5%84%E6%96%99)

| 仓库传送门 | Star | 最近更新 | 标签 | 内容说明 |
| --- | ---: | :---: | --- | --- |
| **[yujiachen-y/HDU_OS_Assignment_2017_SimpleFileSystem](https://github.com/yujiachen-y/HDU_OS_Assignment_2017_SimpleFileSystem)** | 78 ★ | 2018-10 | `实验/课设` | 操作系统课程设计高星经典参考：简单文件系统的实现。 |
| **[leslievan/Operator_System](https://github.com/leslievan/Operator_System)** | 72 ★ | 2023-03 | `实验/课设` | 操作系统 Lab1、Lab2、Lab3、Lab5 实验代码与说明。 |
| **[shaonianruntu/Operating-System-Assignment](https://github.com/shaonianruntu/Operating-System-Assignment)** | 30 ★ | 2022-04 | `实验/课设` | 操作系统全套实验作业与报告参考。 |
| **[lwzhuo/SimpleFileSystem](https://github.com/lwzhuo/SimpleFileSystem)** | 17 ★ | 2019-09 | `实验/课设` | 操作系统实验五简单文件系统实现与文档。 |
| **[CelestialMelody/HDU-OS-LAB](https://github.com/CelestialMelody/HDU-OS-LAB)** | 15 ★ | 2022-12 | `实验/课设` | 覆盖内核编译、系统调用、pstree、模拟 shell、信号量、管道/消息队列/共享内存、简单文件系统与 PTA 实验。 |
| **[hongdouzza/HDU-OS-Experiment](https://github.com/hongdouzza/HDU-OS-Experiment)** | 10 ★ | 2025-04 | `实验/课设` | 2025 杭电操作系统实践课 Lab1/Lab3/Lab5 参考。 |
| **[WNN6231/HDU-Operating_System_Laboratory](https://github.com/WNN6231/HDU-Operating_System_Laboratory)** | 0 ★ | 2026-02 | `实验/课设` `课件PPT` | 2025 操作系统实验（含内核编译、系统调用、RISC-V OS 分组实验文档与代码）。 |
| **[CSharperMantle/hdu2026_os_exp](https://github.com/CSharperMantle/hdu2026_os_exp)** | 1 ★ | 2026-05 | `实验/课设` | 2025-2026-2 学期《操作系统课程实践》实验代码。 |
| **[C-KyS/Course_Practice_for_Operating_System](https://github.com/C-KyS/Course_Practice_for_Operating_System)** | 0 ★ | 2026-04 | `实验/课设` | 2026 杭电操作系统课程实践代码（Lab1/Lab3/Lab5）。 |
| **[Zhlee0311/os_lab](https://github.com/Zhlee0311/os_lab)** | 1 ★ | 2025-04 | `实验/课设` | 2025 操作系统实验（task1–4 与文件系统 fs）。 |
| **[Loststray/hdu-os-lab](https://github.com/Loststray/hdu-os-lab)** | 1 ★ | 2025-04 | `实验/课设` | 2025 杭州电子科技大学操作系统实验（lab2 / lab3 / lab5）。 |

#### 计算机网络 & 计网实验 & 网络编程

- [FengGuanxi/HDU-Experience → 计算机网络](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C)
- [FengGuanxi/HDU-Experience → 网络编程](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E7%BD%91%E7%BB%9C%E7%BC%96%E7%A8%8B)
- [HDU-Course/H-HDU → 计算机网络](https://github.com/HDU-Course/H-HDU/tree/master/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C)
- [HDU-Course/HDU-FinalExamPaper → 计算机网络](https://github.com/HDU-Course/HDU-FinalExamPaper/tree/main/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C)
- [xiao-jay/HDU_data → 计算机网络](https://github.com/xiao-jay/HDU_data/tree/master/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C)
- [HDU-Course/hdu-term-project-helper → 计算机网络实验](https://github.com/HDU-Course/hdu-term-project-helper/tree/main/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C%E5%AE%9E%E9%AA%8C)
- [imba-tjd/HDUHomework → ComputerNetworking](https://github.com/imba-tjd/HDUHomework/tree/master/ComputerNetworking)
- [Fo01/Hduer-Help-Hduer → 计算机网络](https://github.com/Fo01/Hduer-Help-Hduer/tree/main/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C)
- [ClericYi/HDU → 计算机网络（根目录另含 `计算机网络.md`）](https://github.com/ClericYi/HDU/tree/master/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C)
- [Dion6850/HDU-fuxiziyong → 计算机网络](https://github.com/Dion6850/HDU-fuxiziyong/tree/main/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C)
- [kusoxing/HDU-exam → 计算机网络](https://github.com/kusoxing/HDU-exam/tree/master/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C)
- [ChenSiny/Hdu_Course_Record → 计算机网络理论+实验](https://github.com/ChenSiny/Hdu_Course_Record/tree/main/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C%E7%90%86%E8%AE%BA%2B%E5%AE%9E%E9%AA%8C)

| 仓库传送门 | Star | 最近更新 | 标签 | 内容说明 |
| --- | ---: | :---: | --- | --- |
| **[qizhao-umbc/HDU-Computer-Networking-Lab](https://github.com/qizhao-umbc/HDU-Computer-Networking-Lab)** | 11 ★ | 2021-12 | `实验/课设` | 杭电计算机网络 Lab1–15 实验合集。 |
| **[fenglan12/HDU_ComputerNetworkExperiment](https://github.com/fenglan12/HDU_ComputerNetworkExperiment)** | 8 ★ | 2024-01 | `实验/课设` | 2024 杭电计算机网络实验报告参考。 |
| **[GilesWong/Experiment-of-Computer-Network](https://github.com/GilesWong/Experiment-of-Computer-Network)** | 3 ★ | 2020-02 | `实验/课设` | 计网实验（DNS / HTTP / HTTPS / TCP 与实验七至九）。 |
| **[gaga0714/HDU_CN](https://github.com/gaga0714/HDU_CN)** | 2 ★ | 2024-12 | `实验/课设` | 2024 计算机网络实验参考。 |
| **[WNN6231/HDU-Computer_Network_Experiment](https://github.com/WNN6231/HDU-Computer_Network_Experiment)** | 0 ★ | 2026-02 | `实验/课设` `课件PPT` | 2025 计网实验汇总（含课内资料、实验任务与实验报告模板）。 |
| **[C-KyS/Computer_Network_Lab](https://github.com/C-KyS/Computer_Network_Lab)** | 0 ★ | 2025-11 | `实验/课设` | 2025 计算机网络实验代码。 |

#### 数据库原理（甲）& 数据库课设

- [FengGuanxi/HDU-Experience → 数据库原理甲](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E6%95%B0%E6%8D%AE%E5%BA%93%E5%8E%9F%E7%90%86%E7%94%B2)
- [HDU-Course/H-HDU → 数据库](https://github.com/HDU-Course/H-HDU/tree/master/%E6%95%B0%E6%8D%AE%E5%BA%93)
- [HDU-Course/HDU-FinalExamPaper → 数据库](https://github.com/HDU-Course/HDU-FinalExamPaper/tree/main/%E6%95%B0%E6%8D%AE%E5%BA%93)
- [HDU-Course/HDU-Final-Exam → 数据库](https://github.com/HDU-Course/HDU-Final-Exam/tree/master/%E6%95%B0%E6%8D%AE%E5%BA%93)
- [xiao-jay/HDU_data → 数据库原理甲](https://github.com/xiao-jay/HDU_data/tree/master/%E6%95%B0%E6%8D%AE%E5%BA%93%E5%8E%9F%E7%90%86%E7%94%B2)
- [xiao-jay/HDU_data → 数据库](https://github.com/xiao-jay/HDU_data/tree/master/%E6%95%B0%E6%8D%AE%E5%BA%93)
- [HDU-Course/hdu-term-project-helper → 数据库](https://github.com/HDU-Course/hdu-term-project-helper/tree/main/%E6%95%B0%E6%8D%AE%E5%BA%93)
- [imba-tjd/HDUHomework → Databases](https://github.com/imba-tjd/HDUHomework/tree/master/Databases)
- [imba-tjd/HDUHomework → Oracle](https://github.com/imba-tjd/HDUHomework/tree/master/Oracle)
- [JackChanel/HDU_QuickLearner → 数据库原理](https://github.com/JackChanel/HDU_QuickLearner/tree/main/%E6%95%B0%E6%8D%AE%E5%BA%93%E5%8E%9F%E7%90%86)
- [JJJerryKing/hdu → 数据库](https://github.com/JJJerryKing/hdu/tree/main/%E6%95%B0%E6%8D%AE%E5%BA%93)
- [kiramyby/HDU-MTs → DataBase_Principles](https://github.com/kiramyby/HDU-MTs/tree/main/DataBase_Principles)
- [sleepyhead555/HDU_yxx → 数据库](https://github.com/sleepyhead555/HDU_yxx/tree/main/%E6%95%B0%E6%8D%AE%E5%BA%93)

| 仓库传送门 | Star | 最近更新 | 标签 | 内容说明 |
| --- | ---: | :---: | --- | --- |
| **[CSharperMantle/erke_mgmt](https://github.com/CSharperMantle/erke_mgmt)** | 5 ★ | 2025-04 | `实验/课设` | 《数据库原理课程设计》完整前后端与 SQL 项目（学生课外活动管理系统）。 |
| **[ZhenyuYangK/HDU-Database-Course-design](https://github.com/ZhenyuYangK/HDU-Database-Course-design)** | 3 ★ | 2026-06 | `实验/课设` | 2026 数据库课程设计完整前后端项目。 |
| **[Zhlee0311/db_lab](https://github.com/Zhlee0311/db_lab)** | 2 ★ | 2024-06 | `实验/课设` | 数据库系统原理实验代码与记录。 |

#### 编译原理 & 编译原理课程实践

- [FengGuanxi/HDU-Experience → 编译原理](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E7%BC%96%E8%AF%91%E5%8E%9F%E7%90%86)
- [HDU-Course/HDU-FinalExamPaper → 编译原理](https://github.com/HDU-Course/HDU-FinalExamPaper/tree/main/%E7%BC%96%E8%AF%91%E5%8E%9F%E7%90%86)
- [xiao-jay/HDU_data → 编译原理](https://github.com/xiao-jay/HDU_data/tree/master/%E7%BC%96%E8%AF%91%E5%8E%9F%E7%90%86)
- [HDU-Course/hdu-term-project-helper → 编译原理](https://github.com/HDU-Course/hdu-term-project-helper/tree/main/%E7%BC%96%E8%AF%91%E5%8E%9F%E7%90%86)
- [HDU-Course/HDU-CSLab → CompilationPrincipleLab](https://github.com/HDU-Course/HDU-CSLab/tree/main/CompilationPrincipleLab)
- [kusoxing/HDU-exam → 编译原理](https://github.com/kusoxing/HDU-exam/tree/master/%E7%BC%96%E8%AF%91%E5%8E%9F%E7%90%86)

| 仓库传送门 | Star | 最近更新 | 标签 | 内容说明 |
| --- | ---: | :---: | --- | --- |
| **[WeizhongQiu/HDU-CompilersLabs](https://github.com/WeizhongQiu/HDU-CompilersLabs)** | 15 ★ | 2024-12 | `实验/课设` | 编译原理实验：C/C++ 词法语法分析 + Flex/Bison SysY2022 编译器。 |
| **[shaonianruntu/Compilation-Principle-Assignment](https://github.com/shaonianruntu/Compilation-Principle-Assignment)** | 15 ★ | 2022-04 | `实验/课设` | 编译原理全套课程实验作业参考。 |
| **[liujiming789/hdu-compiler-Ll1-parser](https://github.com/liujiming789/hdu-compiler-Ll1-parser)** | 9 ★ | 2019-01 | `实验/课设` `课件PPT` | 编译原理 LL(1) 课设实现，附《编译原理实验指导书.pdf》与实验报告。 |
| **[hjs557523/Computer-Experiment-on-the-Compilers-Principles](https://github.com/hjs557523/Computer-Experiment-on-the-Compilers-Principles)** | 6 ★ | 2019-04 | `实验/课设` | 计院《编译原理》上机工程（词法、语法、语义分析）。 |
| **[gaga0714/principles-and-techniques-of-compilers](https://github.com/gaga0714/principles-and-techniques-of-compilers)** | 5 ★ | 2024-12 | `实验/课设` | 2024 杭电编译原理实验参考。 |
| **[C-KyS/HDU_Practice_Compiler](https://github.com/C-KyS/HDU_Practice_Compiler)** | 3 ★ | 2025-12 | `实验/课设` | 2025 编译原理课程实践实验代码。 |
| **[CSharperMantle/hdu2025_compiler_principles](https://github.com/CSharperMantle/hdu2025_compiler_principles)** | 2 ★ | 2026-05 | `实验/课设` | 2025-2026-1《编译原理课程实践》实验代码与说明。 |
| **[tuhaozhuo/HDU-Compilation-2025](https://github.com/tuhaozhuo/HDU-Compilation-2025)** | 1 ★ | 2025-12 | `实验/课设` | 2025 编译原理实践（词法、语法、中间代码生成，C++ 实现）。 |
| **[Zhlee0311/compiler_lab](https://github.com/Zhlee0311/compiler_lab)**<br>🌐 [在线访问](https://github.com/Zhlee0311/RegexTrans) | 1 ★ | 2024-12 | `实验/课设` | 2024 编译原理实验（lab1–lab3）。 |
| **[DZ-666590/hdu-compiler-labs](https://github.com/DZ-666590/hdu-compiler-labs)** | 0 ★ | 2026-12 | `实验/课设` | 2026 编译原理课程实践实验一至四完整代码。 |
| **[lingluofly/SysY](https://github.com/lingluofly/SysY)** | 0 ★ | 2026-03 | `实验/课设` | 2026 编译原理实验四 SysY 语法/文法分析器与语义分析。 |
| **[Zhou-Weixin/hdu-compiler-principles-homework-code](https://github.com/Zhou-Weixin/hdu-compiler-principles-homework-code)** | 0 ★ | 2026-06 | `复习笔记` `实验/课设` | 编译原理核心算法 Jupyter Notebook（正则转 NFA/DFA、消左递归/左公因子、FIRST 集等，期末手算复习利器）。 |

#### 算法设计与分析 & 软件工程系列

- [FengGuanxi/HDU-Experience → 算法导论](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E7%AE%97%E6%B3%95%E5%AF%BC%E8%AE%BA)
- [FengGuanxi/HDU-Experience → 软件工程](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E8%BD%AF%E4%BB%B6%E5%B7%A5%E7%A8%8B)
- [FengGuanxi/HDU-Experience → 软件需求分析](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E8%BD%AF%E4%BB%B6%E9%9C%80%E6%B1%82%E5%88%86%E6%9E%90)
- [xiao-jay/HDU_data → 算法分析和设计](https://github.com/xiao-jay/HDU_data/tree/master/%E7%AE%97%E6%B3%95%E5%88%86%E6%9E%90%E5%92%8C%E8%AE%BE%E8%AE%A1)
- [xiao-jay/HDU_data → 软件工程](https://github.com/xiao-jay/HDU_data/tree/master/%E8%BD%AF%E4%BB%B6%E5%B7%A5%E7%A8%8B)
- [HDU-Course/hdu-term-project-helper → 算法设计与分析](https://github.com/HDU-Course/hdu-term-project-helper/tree/main/%E7%AE%97%E6%B3%95%E8%AE%BE%E8%AE%A1%E4%B8%8E%E5%88%86%E6%9E%90)
- [imba-tjd/HDUHomework → AnalysisAndDesignOfAlgorithms](https://github.com/imba-tjd/HDUHomework/tree/master/AnalysisAndDesignOfAlgorithms)
- [imba-tjd/HDUHomework → SoftwareEngineeringIntroduction](https://github.com/imba-tjd/HDUHomework/tree/master/SoftwareEngineeringIntroduction)
- [imba-tjd/HDUHomework → SoftwareProcessAndManagement](https://github.com/imba-tjd/HDUHomework/tree/master/SoftwareProcessAndManagement)
- [imba-tjd/HDUHomework → SoftwareRequirementsAnalysis](https://github.com/imba-tjd/HDUHomework/tree/master/SoftwareRequirementsAnalysis)
- [ClericYi/HDU → 软件工程](https://github.com/ClericYi/HDU/tree/master/%E8%BD%AF%E4%BB%B6%E5%B7%A5%E7%A8%8B)
- [Dion6850/HDU-fuxiziyong → 算法分析与设计](https://github.com/Dion6850/HDU-fuxiziyong/tree/main/%E7%AE%97%E6%B3%95%E5%88%86%E6%9E%90%E4%B8%8E%E8%AE%BE%E8%AE%A1)
- [kusoxing/HDU-exam → 软件工程](https://github.com/kusoxing/HDU-exam/tree/master/%E8%BD%AF%E4%BB%B6%E5%B7%A5%E7%A8%8B)
- [WangYifan321/HDU-finally-exam → 软件工程](https://github.com/WangYifan321/HDU-finally-exam/tree/main/%E8%BD%AF%E4%BB%B6%E5%B7%A5%E7%A8%8B)

| 仓库传送门 | Star | 最近更新 | 标签 | 内容说明 |
| --- | ---: | :---: | --- | --- |
| **[Big-Buffer/DCManageSystem](https://github.com/Big-Buffer/DCManageSystem)** | 5 ★ | 2022-09 | `实验/课设` | 杭电软工实践后端项目参考（客户违约管理系统）。 |
| **[CSharperMantle/hdu2025_software_eng_thesis_mgmt](https://github.com/CSharperMantle/hdu2025_software_eng_thesis_mgmt)** | 1 ★ | 2026-01 | `实验/课设` | 2025-2026-1《软件工程课程设计》项目参考。 |
| **[C-KyS/Course_Practice_for_Software_Engineering](https://github.com/C-KyS/Course_Practice_for_Software_Engineering)** | 1 ★ | 2026-01 | `实验/课设` | 2026 软件工程课程设计（高校毕业设计管理系统）。 |
| **[hjs557523/software_engineering_experience](https://github.com/hjs557523/software_engineering_experience)** | 1 ★ | 2019-06 | `实验/课设` | 《软件工程导论》全部上机实验报告参考。 |

---

### 3.4 大三/大四方向选修：AI / 图形学 / 体系结构 / 安全 / Web / 物联网

#### 人工智能 / 机器学习 / 深度学习 / 数据挖掘 / NLP / 图像处理

- [FengGuanxi/HDU-Experience → 人工智能导论](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD%E5%AF%BC%E8%AE%BA)
- [FengGuanxi/HDU-Experience → 数字图像处理](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E6%95%B0%E5%AD%97%E5%9B%BE%E5%83%8F%E5%A4%84%E7%90%86)
- [HDU-Course/H-HDU → 机器学习](https://github.com/HDU-Course/H-HDU/tree/master/%E6%9C%BA%E5%99%A8%E5%AD%A6%E4%B9%A0)
- [xiao-jay/HDU_data → 数据挖掘](https://github.com/xiao-jay/HDU_data/tree/master/%E6%95%B0%E6%8D%AE%E6%8C%96%E6%8E%98)
- [xiao-jay/HDU_data → 数字图像处理](https://github.com/xiao-jay/HDU_data/tree/master/%E6%95%B0%E5%AD%97%E5%9B%BE%E5%83%8F%E5%A4%84%E7%90%86)
- [HDU-Course/hdu-term-project-helper → 数据挖掘与数据仓库](https://github.com/HDU-Course/hdu-term-project-helper/tree/main/%E6%95%B0%E6%8D%AE%E6%8C%96%E6%8E%98%E4%B8%8E%E6%95%B0%E6%8D%AE%E4%BB%93%E5%BA%93)
- [Cookiesukaze/hdu_homework_store → 自然语言处理](https://github.com/Cookiesukaze/hdu_homework_store/tree/main/%E8%87%AA%E7%84%B6%E8%AF%AD%E8%A8%80%E5%A4%84%E7%90%86)
- [ChenSiny/Hdu_Course_Record → 人工智能理论+实验](https://github.com/ChenSiny/Hdu_Course_Record/tree/main/%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD%E7%90%86%E8%AE%BA%2B%E5%AE%9E%E9%AA%8C)
- [kiramyby/HDU-MTs → DeepLearning](https://github.com/kiramyby/HDU-MTs/tree/main/DeepLearning)

| 仓库传送门 | Star | 最近更新 | 标签 | 内容说明 |
| --- | ---: | :---: | --- | --- |
| **[hjs557523/The-homework-of-Introduction-to-artificial-intelligence](https://github.com/hjs557523/The-homework-of-Introduction-to-artificial-intelligence)** | 25 ★ | 2019-04 | `实验/课设` | 计院《人工智能导论》课程大作业（遗传算法图像阈值分割）。 |
| **[HDUMIL/summer-school](https://github.com/HDUMIL/summer-school)** | 18 ★ | 2019-10 | `课件PPT` `实验/课设` | 杭电媒体智能实验室（MIL）机器学习与深度学习暑期学校讲义与作业归档。 |
| **[CSharperMantle/hdu2025_data_mining](https://github.com/CSharperMantle/hdu2025_data_mining)** | 2 ★ | 2026-01 | `实验/课设` | 2025-2026-1《数据挖掘》课程实验。 |
| **[CSharperMantle/hdu2025_deep_learning](https://github.com/CSharperMantle/hdu2025_deep_learning)** | 1 ★ | 2026-01 | `实验/课设` | 2025-2026-1《深度学习》课程作业（KNN/MLP/MuseGAN）。 |
| **[CSharperMantle/hdu2026_nlp](https://github.com/CSharperMantle/hdu2026_nlp)** | 1 ★ | 2026-06 | `实验/课设` | 2025-2026-2《自然语言处理》课程实验与期末作业。 |
| **[CSharperMantle/hdu2024_ml_intro](https://github.com/CSharperMantle/hdu2024_ml_intro)** | 1 ★ | 2025-04 | `实验/课设` | 《人工智能导论》课程项目（CNN 实现）。 |
| **[C-KyS/HDU_Natural_Language_Processing_Practice](https://github.com/C-KyS/HDU_Natural_Language_Processing_Practice)** | 0 ★ | — | `实验/课设` | 2025 HDU 自然语言处理实践与 Lab 代码。 |
| **[C-KyS/AI_Computing_Systems_Lab](https://github.com/C-KyS/AI_Computing_Systems_Lab)** | 0 ★ | — | `实验/课设` | 2025 HDU《智能计算系统》课程 Lab 代码。 |
| **[WNN6231/HDU-AI_and_ML_experiment](https://github.com/WNN6231/HDU-AI_and_ML_experiment)** | 0 ★ | 2026-02 | `实验/课设` | 《人工智能与机器学习》6 次完整实验（A*、遗传算法 TSP、知识/贝叶斯/模糊推理、决策树）。 |
| **[yuzezi/HDU---Computational-Theory-and-Applied-Mathematics](https://github.com/yuzezi/HDU---Computational-Theory-and-Applied-Mathematics)** | 1 ★ | 2026-01 | `题库/刷题` `复习笔记` | 计算理论与应用数学历年题/学习通题库 PDF + 计算理论课程笔记（阿寇版），附 2026 考题覆盖说明。 |

#### 计算机图形学 / 体系结构 / 信息安全 / Web / 云计算 / 物联网 / 工程经管

- [FengGuanxi/HDU-Experience → 计算机图形学](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9B%BE%E5%BD%A2%E5%AD%A6)
- [FengGuanxi/HDU-Experience → 计算机系统结构](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%B3%BB%E7%BB%9F%E7%BB%93%E6%9E%84)
- [FengGuanxi/HDU-Experience → 密码学](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E5%AF%86%E7%A0%81%E5%AD%A6)
- [FengGuanxi/HDU-Experience → 网络安全理论与技术](https://github.com/FengGuanxi/HDU-Experience/tree/master/%E5%AD%A6%E4%B9%A0/%E7%BD%91%E7%BB%9C%E5%AE%89%E5%85%A8%E7%90%86%E8%AE%BA%E4%B8%8E%E6%8A%80%E6%9C%AF)
- [xiao-jay/HDU_data → 计算机系统结构](https://github.com/xiao-jay/HDU_data/tree/master/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%B3%BB%E7%BB%9F%E7%BB%93%E6%9E%84)
- [xiao-jay/HDU_data → Android移动开发](https://github.com/xiao-jay/HDU_data/tree/master/Android%E7%A7%BB%E5%8A%A8%E5%BC%80%E5%8F%91)
- [xiao-jay/HDU_data → 工程经济学](https://github.com/xiao-jay/HDU_data/tree/master/%E5%B7%A5%E7%A8%8B%E7%BB%8F%E6%B5%8E%E5%AD%A6)
- [xiao-jay/HDU_data → 项目管理](https://github.com/xiao-jay/HDU_data/tree/master/%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86)
- [HDU-Course/hdu-term-project-helper → 可视计算](https://github.com/HDU-Course/hdu-term-project-helper/tree/main/%E5%8F%AF%E8%A7%86%E8%AE%A1%E7%AE%97)
- [imba-tjd/HDUHomework → InformationSecurityTechnology](https://github.com/imba-tjd/HDUHomework/tree/master/InformationSecurityTechnology)
- [imba-tjd/HDUHomework → EngineeringEconomics](https://github.com/imba-tjd/HDUHomework/tree/master/EngineeringEconomics)
- [kiramyby/HDU-MTs → cloud_computing](https://github.com/kiramyby/HDU-MTs/tree/main/cloud_computing)
- [Fo01/Hduer-Help-Hduer → Web应用与开发](https://github.com/Fo01/Hduer-Help-Hduer/tree/main/Web%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91)

| 仓库传送门 | Star | 最近更新 | 标签 | 内容说明 |
| --- | ---: | :---: | --- | --- |
| **[NoAXI/NoAXI-LoongArch-CPU](https://github.com/NoAXI/NoAXI-LoongArch-CPU)** | 26 ★ | 2024-09 | `实验/课设` | 杭电 NoAXI 队 2024 龙芯杯国二乱序 CPU，体系结构/计组进阶硬核参考。 |
| **[Hong10855/HDU_IoT_Sensing_and_Control_Laboratory](https://github.com/Hong10855/HDU_IoT_Sensing_and_Control_Laboratory)** | 4 ★ | 2024-03 | `实验/课设` | 杭州电子科技大学物联传感和控制实验室资料（物联网方向）。 |
| **[HanhaiNotHai/ComputerGraphics](https://github.com/HanhaiNotHai/ComputerGraphics)** | 3 ★ | 2022-06 | `试卷/真题` `实验/课设` | 《计算机图形学》9 次实验（Bresenham、几何变换、裁剪、消隐、曲面等）及 `期末/` 复习目录。 |
| **[CSharperMantle/hdu2025_graphics](https://github.com/CSharperMantle/hdu2025_graphics)** | 2 ★ | 2025-06 | `实验/课设` | 2025《计算机图形学》课程任务实现。 |
| **[Sh10rl/hdu2025_computer_system2](https://github.com/Sh10rl/hdu2025_computer_system2)** | 1 ★ | 2026-11 | `实验/课设` | 2025-2026-1《计算机系统 2》课程设计。 |
| **[WNN6231/HDU-Web-System-Technology](https://github.com/WNN6231/HDU-Web-System-Technology)** | 0 ★ | 2026-02 | `实验/课设` | 2025《Web 系统与技术》实验一至三与综合大作业。 |
| **[WNN6231/HDU-CyberSecurityTechnology](https://github.com/WNN6231/HDU-CyberSecurityTechnology)** | 0 ★ | 2026-02 | `实验/课设` `课件PPT` | 2025 网安技术实验一至四及实验教程教材参考。 |
| **[WNN6231/HDU-Computer-Art-Design](https://github.com/WNN6231/HDU-Computer-Art-Design)** | 0 ★ | 2026-02 | `试卷/真题` `实验/课设` | 《计算机辅助图形设计》案例与期末考试素材。 |

---

## 四、大四升学与毕业：考研复试 / 毕设模板 / 选课工具

### 4.1 杭电计算机考研与复试

| 仓库传送门 | Star | 最近更新 | 标签 | 内容说明 |
| --- | ---: | :---: | --- | --- |
| **[ztygalaxy/Hello_HDU](https://github.com/ztygalaxy/Hello_HDU)**<br>🌐 [在线访问](https://ztygalaxy.github.io/Hello_HDU/) | 708 ★ | 2025-02 | `在线站点` `攻略/Wiki` `试卷/真题` | 杭电计算机考研最高星全周期汇总（2011–2025 历年报录比、招生简章、大纲、真题、复试经验）。 |
| **[HanochShi/HDU_Interview](https://github.com/HanochShi/HDU_Interview)** | 20 ★ | 2019-01 | `攻略/Wiki` | 杭电计算机考研复试与机试经验（含《三跨考研复试经验.pdf》）。 |
| **[lambdacat94/HDUDS](https://github.com/lambdacat94/HDUDS)** | 18 ★ | 2016-03 | `试卷/真题` | 杭电 2011–2015 数据结构考研真题代码题解。 |
| **[zhengjjjjie/HDU_oj](https://github.com/zhengjjjjie/HDU_oj)** | 3 ★ | 2024-03 | `试卷/真题` | 杭电研究生复试机试/笔试真题代码（含 2019 笔试题与高频 HDUOJ 题解）。 |
| **[jiebaomaster/kaoyan](https://github.com/jiebaomaster/kaoyan)** | 3 ★ | 2020-06 | `复习笔记` `试卷/真题` | 杭电考研复试准备资料（专业课理论整理、算法笔记、数据结构与高频题解）。 |

### 4.2 毕业论文、实验报告与答辩 PPT 模板

| 仓库传送门 | Star | 最近更新 | 标签 | 内容说明 |
| --- | ---: | :---: | --- | --- |
| **[myhsia/hduthesis](https://github.com/myhsia/hduthesis)** | 64 ★ | 2025-03 | `工具/模板` | 杭电本硕学位论文 LaTeX 模板（已收录至 CTAN，持续维护）。 |
| **[LeoAlex0/LaTeX-HDU-Bachelor-Thesis](https://github.com/LeoAlex0/LaTeX-HDU-Bachelor-Thesis)** | 45 ★ | 2021-05 | `工具/模板` | 杭电本科毕业设计论文及开题报告 LaTeX 模板。 |
| **[m13253/LaTeX-HDU-Bachelor-Thesis](https://github.com/m13253/LaTeX-HDU-Bachelor-Thesis)** | 30 ★ | 2020-01 | `工具/模板` | 经典杭电本科毕业设计 LaTeX 模板上游仓库。 |
| **[gtg2619/HDU-THESIS-TEMPLATE-TEX](https://github.com/gtg2619/HDU-THESIS-TEMPLATE-TEX)** | 0 ★ | 2026-06 | `工具/模板` | 2026 杭电本科毕业论文 LaTeX 模板（支持 Docker 一键编译）。 |
| **[Solitario119/hdu-thesis-templates](https://github.com/Solitario119/hdu-thesis-templates)** | 6 ★ | 2026-12 | `工具/模板` | 2026 杭电工科硕博学位论文 Word + LaTeX 双格式模板，附排版指南与定稿检查清单。 |
| **[wennboo/HDU-latex-template-for-master](https://github.com/wennboo/HDU-latex-template-for-master)** | 22 ★ | 2025-01 | `工具/模板` | 杭电硕博学位论文 LaTeX 模板（2025 更新）。 |
| **[xmlu/hduthesis](https://github.com/xmlu/hduthesis)** | 16 ★ | 2026-03 | `工具/模板` | 杭电研究生学位论文 LaTeX 模板（2026 更新）。 |
| **[woshiluo/hdu-report-typst](https://github.com/woshiluo/hdu-report-typst)** | 5 ★ | 2025-11 | `工具/模板` | 杭电课程实验报告 Typst 模板（轻量快速排版）。 |
| **[wennboo/HDU-opening-experimental-report](https://github.com/wennboo/HDU-opening-experimental-report)** | 5 ★ | 2024-12 | `工具/模板` | 杭电开题报告、实验报告与思政报告 LaTeX 模板。 |
| **[Naasi-LF/HDU-Beamer-Theme](https://github.com/Naasi-LF/HDU-Beamer-Theme)** | 0 ★ | 2026-10 | `工具/模板` | 2026 杭电风格 Beamer 演示文稿主题（基于 THU-Beamer-Theme 改造）。 |
| **[tianshuo886/hdu-ppt-master-templates](https://github.com/tianshuo886/hdu-ppt-master-templates)** | 1 ★ | 2026-12 | `工具/模板` | 2026 杭电学术汇报与答辩 PPT 模板（PPT Master）。 |

### 4.3 计院高频实用工具

| 仓库传送门 | Star | 最近更新 | 标签 | 内容说明 |
| --- | ---: | :---: | --- | --- |
| **[cr4n5/HDU-KillCourse](https://github.com/cr4n5/HDU-KillCourse)** | 300 ★ | 2026-12 | `工具/模板` | 杭电选课/抢课高星工具（Go 实现，持续维护至 2026-12）。 |
| **[EPower233/HDU-KillCourse-NEXT](https://github.com/EPower233/HDU-KillCourse-NEXT)** | 2 ★ | 2026-12 | `工具/模板` | 2026 Rust 重写的新一代 HDU-KillCourse 选课工具。 |
| **[cr4n5/HDU-course_list](https://github.com/cr4n5/HDU-course_list)** | 10 ★ | 2025-06 | `工具/模板` | 选课前任务落实情况课程列表导出工具。 |
| **[Xboxpig/HDU-CourseDownloader](https://github.com/Xboxpig/HDU-CourseDownloader)** | 0 ★ | 2026-06 | `工具/模板` | 2026 杭电网课视频下载器。 |
| **[Yue-bin/HDU_course_online](https://github.com/Yue-bin/HDU_course_online)** | 6 ★ | 2024-11 | `工具/模板` | 杭电智慧课堂辅助脚本工具。 |

---

## 五、按单科只拉一个目录的 Git 速查命令

计院期末冲刺只想拉某一门课的试卷/课件，不想把几 GB 大仓全部克隆到本地时，直接套用下面模板即可：

```bash
# 示例 1：只拉 HDU-FinalExamPaper 中的“计算机组成原理”与“操作系统”试卷
git clone --filter=blob:none --no-checkout --depth=1 https://github.com/HDU-Course/HDU-FinalExamPaper.git
cd HDU-FinalExamPaper
git sparse-checkout set "计算机组成原理" "操作系统"
git checkout

# 示例 2：只拉 FengGuanxi/HDU-Experience 中的“学习/编译原理”
git clone --filter=blob:none --no-checkout --depth=1 https://github.com/FengGuanxi/HDU-Experience.git
cd HDU-Experience
git sparse-checkout set "学习/编译原理"
git checkout
```
