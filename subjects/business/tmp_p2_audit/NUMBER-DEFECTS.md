# Paper 2 number defects — type 1 (staff count / wage bill vs the case's own costs)

_Re-scanned on 2027-01-02 by `tmp_p2_audit/scan-type1.mjs` (the original copy of this file was not on disk). The table lists every case found in the pre-fix bank; the verdict column says what this run did with it._

**Defect.** The case states a staff count and an average salary, so its wage bill is staff × salary. Wages are part of the business's own costs, but in these cases the wage bill is larger than the case's fixed costs — often larger than its total costs or revenue — so the case cannot add up.

**Count:** 295 of 3,000 cases. **Verdicts:** 266 fixed (35 salary-only, 231 staff/salary) and 29 left for a rewrite.

**Fix rule.** Wage bill brought to at most 90% of fixed costs in both years (at least 10% left for other overheads), with at least 6 staff and an average salary of at least 10,000; salary-only fixes keep the bill at or below 80% and salary at least 12,000. `rewrite` = fixed costs are too small for any plausible staff/salary pair (wage bill is a multiple of revenue), left alone per the run rule.

| Case | Sec | Before (as found) | Verdict |
| --- | --- | --- | --- |
| P2_SET_601 | 11 | wage bill £886,600/£967,200 vs fixed costs £417,100/£421,400 | fixed |
| P2_SET_602 | 11 | wage bill £880,000/£1,000,000 vs fixed costs £79,700/£82,101 | fixed |
| P2_SET_603 | 11 | wage bill £430,100/£508,300 vs fixed costs £96,500/£99,615 | fixed |
| P2_SET_604 | 11 | wage bill £440,400/£550,500 vs fixed costs £143,900/£148,230 | fixed |
| P2_SET_605 | 11 | wage bill £1,774,500/£1,820,000 vs fixed costs £216,700/£244,341 | fixed |
| P2_SET_607 | 12 | wage bill £1,164,800/£1,206,400 vs fixed costs £490,900/£500,700 | fixed |
| P2_SET_608 | 12 | wage bill £1,384,600/£1,384,600 vs fixed costs £80,700/£89,584 | fixed |
| P2_SET_609 | 12 | wage bill $1,005,000/$1,072,000 vs fixed costs $193,300/$195,545 | fixed |
| P2_SET_610 | 12 | wage bill $319,200/$319,200 vs fixed costs $132,700/$134,000 | fixed |
| P2_SET_611 | 12 | wage bill $550,400/$550,400 vs fixed costs $140,400/$154,715 | fixed |
| P2_SET_612 | 12 | wage bill $1,288,000/$1,320,200 vs fixed costs $202,800/$208,930 | fixed |
| P2_SET_613 | 12 | wage bill $676,800/$705,000 vs fixed costs $139,400/$142,200 | fixed |
| P2_SET_614 | 12 | wage bill $1,568,000/$1,612,800 vs fixed costs $89,600/$94,405 | fixed |
| P2_SET_615 | 12 | wage bill $1,031,400/$1,031,400 vs fixed costs $140,300/$143,104 | fixed |
| P2_SET_616 | 12 | wage bill $542,100/$583,800 vs fixed costs $135,400/$151,585 | fixed |
| P2_SET_617 | 12 | wage bill €792,000/€792,000 vs fixed costs €278,100/€283,700 | fixed |
| P2_SET_618 | 12 | wage bill €569,100/€650,400 vs fixed costs €116,200/€119,795 | fixed |
| P2_SET_619 | 12 | wage bill €628,000/€628,000 vs fixed costs €153,800/€158,400 | fixed |
| P2_SET_620 | 12 | wage bill €1,277,100/€1,277,100 vs fixed costs €335,700/€360,335 | fixed |
| P2_SET_621 | 12 | wage bill €513,600/€599,200 vs fixed costs €163,100/€167,825 | fixed |
| P2_SET_622 | 12 | wage bill €774,000/€890,100 vs fixed costs €501,900/€506,900 | fixed |
| P2_SET_623 | 12 | wage bill €1,804,800/€1,880,000 vs fixed costs €73,000/€74,480 | fixed |
| P2_SET_624 | 12 | wage bill $1,151,300/$1,191,000 vs fixed costs $143,000/$160,625 | fixed |
| P2_SET_625 | 12 | wage bill £388,300/£494,200 vs fixed costs £195,300/£199,238 | fixed |
| P2_SET_626 | 12 | wage bill £712,800/£742,500 vs fixed costs £199,900/£201,960 | fixed |
| P2_SET_627 | 12 | wage bill £1,070,400/£1,070,400 vs fixed costs £332,800/£352,785 | fixed |
| P2_SET_628 | 12 | wage bill £622,200/£695,400 vs fixed costs £191,000/£194,750 | fixed |
| P2_SET_629 | 12 | wage bill £579,500/£610,000 vs fixed costs £213,600/£215,985 | fixed |
| P2_SET_630 | 12 | wage bill £721,600/£754,400 vs fixed costs £96,500/£104,220 | fixed |
| P2_SET_631 | 12 | wage bill £690,000/£724,500 vs fixed costs £182,400/£195,275 | fixed |
| P2_SET_632 | 12 | wage bill £346,500/£346,500 vs fixed costs £174,500/£178,000 | fixed |
| P2_SET_633 | 12 | wage bill $954,200/$954,200 vs fixed costs $340,700/$374,650 | fixed |
| P2_SET_635 | 12 | wage bill $2,204,000/$2,242,000 vs fixed costs $200,800/$210,600 | fixed |
| P2_SET_636 | 12 | wage bill $317,900/$346,800 vs fixed costs $78,500/$85,800 | fixed |
| P2_SET_637 | 12 | wage bill $400,800/$434,200 vs fixed costs $249,600/$252,100 | fixed |
| P2_SET_639 | 12 | wage bill $464,100/$464,100 vs fixed costs $69,000/$73,040 | fixed |
| P2_SET_641 | 12 | wage bill €345,800/€370,500 vs fixed costs €226,600/€239,825 | fixed |
| P2_SET_642 | 12 | wage bill €1,271,000/€1,271,000 vs fixed costs €136,800/€147,680 | fixed |
| P2_SET_643 | 12 | wage bill €613,700/€646,000 vs fixed costs €92,900/€99,470 | fixed |
| P2_SET_644 | 12 | wage bill €1,587,300/€1,673,100 vs fixed costs €160,200/€163,560 | fixed |
| P2_SET_646 | 12 | wage bill €1,630,800/€1,676,100 vs fixed costs €156,800/€158,465 | fixed |
| P2_SET_647 | 12 | wage bill €659,400/€690,800 vs fixed costs €80,700/€85,500 | fixed |
| P2_SET_648 | 12 | wage bill $765,600/$861,300 vs fixed costs $178,600/$180,540 | fixed |
| P2_SET_649 | 12 | wage bill £510,000/£552,500 vs fixed costs £295,100/£312,851 | fixed |
| P2_SET_650 | 12 | wage bill £1,775,500/£1,855,000 vs fixed costs £506,500/£538,560 | fixed |
| P2_SET_651 | 12 | wage bill £1,038,800/£1,113,000 vs fixed costs £147,500/£151,470 | fixed |
| P2_SET_652 | 12 | wage bill £468,000/£468,000 vs fixed costs £250,400/£255,400 | fixed |
| P2_SET_653 | 12 | wage bill £779,400/£779,400 vs fixed costs £79,000/£86,920 | fixed |
| P2_SET_654 | 12 | wage bill £750,000/£780,000 vs fixed costs £183,100/£209,040 | fixed |
| P2_SET_655 | 12 | wage bill £870,000/£900,000 vs fixed costs £115,900/£117,078 | fixed |
| P2_SET_656 | 12 | wage bill £1,801,800/£1,844,700 vs fixed costs £203,500/£228,240 | fixed |
| P2_SET_657 | 12 | wage bill $682,000/$744,000 vs fixed costs $178,100/$183,425 | fixed |
| P2_SET_658 | 12 | wage bill $864,000/$864,000 vs fixed costs $79,300/$86,420 | fixed |
| P2_SET_659 | 12 | wage bill $662,000/$761,300 vs fixed costs $111,500/$112,860 | fixed |
| P2_SET_661 | 13 | wage bill $817,500/$817,500 vs fixed costs $254,100/$261,665 | fixed |
| P2_SET_663 | 13 | wage bill $886,400/$969,500 vs fixed costs $227,200/$234,600 | fixed |
| P2_SET_664 | 13 | wage bill $261,100/$298,400 vs fixed costs $73,700/$81,796 | fixed |
| P2_SET_665 | 13 | wage bill €1,980,000/€2,010,000 vs fixed costs €266,800/€274,680 | fixed |
| P2_SET_666 | 13 | wage bill €603,500/€639,000 vs fixed costs €139,400/€149,000 | fixed |
| P2_SET_667 | 13 | wage bill €484,500/€549,100 vs fixed costs €178,700/€182,300 | fixed |
| P2_SET_668 | 13 | wage bill €993,000/€1,092,300 vs fixed costs €142,600/€145,521 | fixed |
| P2_SET_669 | 13 | wage bill €340,800/€369,200 vs fixed costs €143,800/€145,140 | fixed |
| P2_SET_671 | 13 | wage bill €966,000/€966,000 vs fixed costs €108,600/€111,000 | fixed |
| P2_SET_672 | 13 | wage bill $1,849,500/$1,890,600 vs fixed costs $139,900/$148,295 | fixed |
| P2_SET_674 | 13 | wage bill £766,800/£852,000 vs fixed costs £129,400/£132,990 | fixed |
| P2_SET_675 | 13 | wage bill £959,400/£996,300 vs fixed costs £104,000/£106,085 | fixed |
| P2_SET_676 | 13 | wage bill £1,459,500/£1,501,200 vs fixed costs £251,500/£274,050 | fixed |
| P2_SET_677 | 13 | wage bill £391,000/£469,200 vs fixed costs £275,200/£283,500 | fixed |
| P2_SET_678 | 13 | wage bill £785,400/£892,500 vs fixed costs £285,300/£287,945 | fixed |
| P2_SET_679 | 13 | wage bill £342,000/£380,000 vs fixed costs £184,200/£189,696 | fixed |
| P2_SET_680 | 13 | wage bill £2,432,000/£2,470,000 vs fixed costs £249,800/£260,875 | fixed |
| P2_SET_681 | 13 | wage bill $604,800/$734,400 vs fixed costs $142,800/$146,050 | fixed |
| P2_SET_682 | 13 | wage bill $404,800/$441,600 vs fixed costs $222,000/$224,200 | fixed |
| P2_SET_683 | 13 | wage bill $1,729,000/$1,774,500 vs fixed costs $131,500/$144,720 | fixed |
| P2_SET_684 | 13 | wage bill $1,428,200/$1,505,400 vs fixed costs $236,400/$238,370 | fixed |
| P2_SET_685 | 13 | wage bill $1,315,200/$1,315,200 vs fixed costs $101,700/$102,724 | fixed |
| P2_SET_686 | 13 | wage bill $616,400/$643,200 vs fixed costs $113,800/$116,160 | fixed |
| P2_SET_687 | 13 | wage bill $1,872,000/$1,872,000 vs fixed costs $182,000/$187,485 | fixed |
| P2_SET_688 | 13 | wage bill $498,600/$581,700 vs fixed costs $168,100/$173,040 | fixed |
| P2_SET_689 | 13 | wage bill €982,800/€1,055,600 vs fixed costs €74,000/€75,880 | fixed |
| P2_SET_690 | 13 | wage bill €585,200/€677,600 vs fixed costs €79,700/€82,088 | fixed |
| P2_SET_691 | 13 | wage bill €1,369,500/€1,411,000 vs fixed costs €113,200/€129,055 | fixed |
| P2_SET_692 | 13 | wage bill €708,900/€834,000 vs fixed costs €350,400/€357,402 | fixed |
| P2_SET_693 | 13 | wage bill €734,400/€816,000 vs fixed costs €97,200/€100,035 | fixed |
| P2_SET_694 | 13 | wage bill €683,400/€804,000 vs fixed costs €135,600/€137,020 | fixed |
| P2_SET_695 | 13 | wage bill €1,848,000/€1,909,600 vs fixed costs €247,100/€261,720 | fixed |
| P2_SET_696 | 13 | wage bill $1,359,000/$1,449,600 vs fixed costs $247,000/$249,550 | fixed |
| P2_SET_697 | 13 | wage bill £778,800/£849,600 vs fixed costs £619,400/£625,600 | fixed |
| P2_SET_698 | 13 | wage bill £1,012,800/£1,055,000 vs fixed costs £140,700/£156,224 | fixed |
| P2_SET_699 | 13 | wage bill £1,432,000/£1,467,800 vs fixed costs £167,500/£179,025 | fixed |
| P2_SET_700 | 13 | wage bill £1,117,200/£1,157,100 vs fixed costs £78,900/£89,208 | fixed |
| P2_SET_701 | 13 | wage bill £1,320,900/£1,356,600 vs fixed costs £161,000/£164,720 | fixed |
| P2_SET_702 | 13 | wage bill £2,006,900/£2,006,900 vs fixed costs £146,900/£167,499 | fixed |
| P2_SET_703 | 13 | wage bill £635,800/£722,500 vs fixed costs £263,700/£266,325 | fixed |
| P2_SET_704 | 13 | wage bill £1,225,600/£1,302,200 vs fixed costs £144,600/£148,990 | fixed |
| P2_SET_705 | 13 | wage bill $890,100/$890,100 vs fixed costs $181,800/$196,280 | fixed |
| P2_SET_706 | 13 | wage bill $1,332,000/$1,332,000 vs fixed costs $105,500/$116,090 | fixed |
| P2_SET_707 | 13 | wage bill $345,600/$384,000 vs fixed costs $176,400/$190,500 | fixed |
| P2_SET_708 | 13 | wage bill $510,900/$628,800 vs fixed costs $178,500/$181,800 | fixed |
| P2_SET_709 | 13 | wage bill $328,000/$328,000 vs fixed costs $67,300/$67,986 | fixed |
| P2_SET_710 | 13 | wage bill $1,845,000/$1,918,800 vs fixed costs $259,100/$273,771 | fixed |
| P2_SET_711 | 13 | wage bill $364,500/$364,500 vs fixed costs $193,000/$194,360 | fixed |
| P2_SET_712 | 13 | wage bill $1,047,200/$1,047,200 vs fixed costs $340,500/$360,900 | fixed |
| P2_SET_713 | 13 | wage bill €1,476,000/€1,512,900 vs fixed costs €106,000/€116,613 | fixed |
| P2_SET_714 | 13 | wage bill €554,800/€642,400 vs fixed costs €194,700/€196,225 | fixed |
| P2_SET_715 | 13 | wage bill €646,300/€646,300 vs fixed costs €259,700/€293,488 | fixed |
| P2_SET_716 | 14 | wage bill €820,800/€820,800 vs fixed costs €162,800/€164,124 | fixed |
| P2_SET_717 | 14 | wage bill €1,176,000/€1,215,200 vs fixed costs €170,400/€187,425 | fixed |
| P2_SET_718 | 14 | wage bill €613,200/€700,800 vs fixed costs €165,800/€169,125 | fixed |
| P2_SET_719 | 14 | wage bill €1,302,600/€1,302,600 vs fixed costs €349,800/€360,810 | fixed |
| P2_SET_721 | 14 | wage bill £1,386,000/£1,463,000 vs fixed costs £370,100/£381,140 | fixed |
| P2_SET_723 | 14 | wage bill £600,000/£600,000 vs fixed costs £180,100/£193,875 | fixed |
| P2_SET_724 | 14 | wage bill £780,900/£822,000 vs fixed costs £144,300/£160,160 | fixed |
| P2_SET_725 | 14 | wage bill £2,208,000/£2,272,000 vs fixed costs £113,400/£121,140 | fixed |
| P2_SET_726 | 14 | wage bill £546,000/£573,300 vs fixed costs £335,400/£382,500 | fixed |
| P2_SET_727 | 14 | wage bill £338,400/£451,200 vs fixed costs £257,900/£263,100 | fixed |
| P2_SET_728 | 14 | wage bill £1,122,000/£1,122,000 vs fixed costs £84,200/£85,884 | fixed |
| P2_SET_729 | 14 | wage bill $729,600/$729,600 vs fixed costs $85,100/$93,730 | fixed |
| P2_SET_730 | 14 | wage bill $1,407,400/$1,543,600 vs fixed costs $290,700/$296,500 | fixed |
| P2_SET_731 | 14 | wage bill $1,259,700/$1,324,300 vs fixed costs $130,600/$134,540 | fixed |
| P2_SET_732 | 14 | wage bill $1,224,000/$1,224,000 vs fixed costs $158,200/$159,840 | fixed |
| P2_SET_733 | 14 | wage bill $447,700/$488,400 vs fixed costs $121,700/$129,030 | fixed |
| P2_SET_734 | 14 | wage bill $1,422,000/$1,422,000 vs fixed costs $259,700/$274,560 | fixed |
| P2_SET_735 | 14 | wage bill $1,141,400/$1,141,400 vs fixed costs $71,400/$73,470 | fixed |
| P2_SET_736 | 14 | wage bill $919,600/$919,600 vs fixed costs $212,200/$214,400 | fixed |
| P2_SET_737 | 14 | wage bill €414,800/€414,800 vs fixed costs €116,900/€118,101 | fixed |
| P2_SET_739 | 14 | wage bill €796,000/€796,000 vs fixed costs €199,900/€203,946 | fixed |
| P2_SET_740 | 14 | wage bill €1,876,200/€1,911,600 vs fixed costs €210,900/€219,700 | fixed |
| P2_SET_741 | 14 | wage bill €422,500/€520,000 vs fixed costs €105,900/€107,010 | fixed |
| P2_SET_742 | 14 | wage bill €550,800/€612,000 vs fixed costs €250,600/€253,101 | fixed |
| P2_SET_744 | 14 | wage bill $530,000/$583,000 vs fixed costs $132,700/$135,135 | fixed |
| P2_SET_746 | 14 | wage bill £997,200/£1,080,300 vs fixed costs £128,400/£131,215 | fixed |
| P2_SET_747 | 14 | wage bill £1,218,800/£1,246,500 vs fixed costs £199,900/£225,888 | fixed |
| P2_SET_748 | 14 | wage bill £1,058,200/£1,098,900 vs fixed costs £212,000/£239,525 | fixed |
| P2_SET_749 | 14 | wage bill £1,068,000/£1,068,000 vs fixed costs £164,800/£168,264 | fixed |
| P2_SET_750 | 14 | wage bill £766,800/£795,200 vs fixed costs £86,700/£97,092 | fixed |
| P2_SET_751 | 14 | wage bill £518,500/£610,000 vs fixed costs £357,900/£365,010 | fixed |
| P2_SET_752 | 14 | wage bill £907,500/£943,800 vs fixed costs £338,200/£348,300 | fixed |
| P2_SET_753 | 14 | wage bill $600,600/$600,600 vs fixed costs $93,600/$94,770 | fixed |
| P2_SET_754 | 14 | wage bill $156,000/$156,000 vs fixed costs $112,000/$122,100 | fixed |
| P2_SET_755 | 14 | wage bill $1,578,500/$1,655,500 vs fixed costs $368,500/$379,100 | fixed |
| P2_SET_756 | 14 | wage bill $646,200/$753,900 vs fixed costs $91,100/$93,060 | fixed |
| P2_SET_757 | 14 | wage bill $669,600/$781,200 vs fixed costs $177,200/$179,000 | fixed |
| P2_SET_759 | 14 | wage bill $894,700/$933,600 vs fixed costs $144,900/$149,460 | fixed |
| P2_SET_760 | 14 | wage bill $702,000/$737,100 vs fixed costs $117,300/$127,926 | fixed |
| P2_SET_761 | 14 | wage bill €1,388,800/€1,475,600 vs fixed costs €218,600/€223,880 | fixed |
| P2_SET_762 | 14 | wage bill €1,696,500/€1,696,500 vs fixed costs €181,300/€206,710 | fixed |
| P2_SET_763 | 14 | wage bill €538,200/€538,200 vs fixed costs €74,600/€75,240 | fixed |
| P2_SET_765 | 14 | wage bill €1,027,600/€1,064,300 vs fixed costs €87,000/€99,210 | fixed |
| P2_SET_766 | 14 | wage bill €609,400/€609,400 vs fixed costs €475,500/€523,020 | fixed |
| P2_SET_767 | 14 | wage bill €554,400/€646,800 vs fixed costs €507,400/€517,503 | fixed |
| P2_SET_768 | 14 | wage bill $760,200/$868,800 vs fixed costs $107,300/$108,790 | fixed |
| P2_SET_769 | 14 | wage bill £907,200/£993,600 vs fixed costs £225,900/£232,725 | fixed |
| P2_SET_770 | 14 | wage bill £1,543,800/£1,543,800 vs fixed costs £190,600/£206,601 | fixed |
| P2_SET_771 | 15 | wage bill £758,200/£847,400 vs fixed costs £226,200/£232,760 | fixed |
| P2_SET_772 | 15 | wage bill £516,600/£545,300 vs fixed costs £209,100/£213,300 | fixed |
| P2_SET_774 | 15 | wage bill £690,000/£717,600 vs fixed costs £212,500/£214,245 | fixed |
| P2_SET_775 | 15 | wage bill £794,200/£919,600 vs fixed costs £180,500/£185,896 | fixed |
| P2_SET_776 | 15 | wage bill £803,600/£832,300 vs fixed costs £138,300/£139,725 | fixed |
| P2_SET_777 | 15 | wage bill $469,200/$496,800 vs fixed costs $135,500/$136,896 | fixed |
| P2_SET_779 | 15 | wage bill $1,024,900/$1,108,000 vs fixed costs $252,500/$254,475 | fixed |
| P2_SET_781 | 15 | wage bill $826,800/$826,800 vs fixed costs $183,900/$202,350 | fixed |
| P2_SET_782 | 15 | wage bill $633,600/$691,200 vs fixed costs $203,900/$207,999 | fixed |
| P2_SET_784 | 15 | wage bill $260,400/$260,400 vs fixed costs $167,400/$184,110 | fixed |
| P2_SET_785 | 15 | wage bill €1,670,100/€1,670,100 vs fixed costs €172,700/€181,995 | fixed |
| P2_SET_786 | 15 | wage bill €333,000/€366,300 vs fixed costs €150,900/€152,570 | fixed |
| P2_SET_787 | 15 | wage bill €841,700/€974,600 vs fixed costs €306,600/€309,700 | fixed |
| P2_SET_789 | 15 | wage bill €1,350,500/€1,350,500 vs fixed costs €191,200/€193,140 | fixed |
| P2_SET_790 | 15 | wage bill €882,200/€882,200 vs fixed costs €191,700/€203,205 | fixed |
| P2_SET_791 | 15 | wage bill €861,300/€861,300 vs fixed costs €249,800/€282,020 | fixed |
| P2_SET_792 | 15 | wage bill $639,400/$722,800 vs fixed costs $241,500/$246,330 | fixed |
| P2_SET_793 | 15 | wage bill £467,400/£467,400 vs fixed costs £142,200/£157,810 | fixed |
| P2_SET_794 | 15 | wage bill £1,436,000/£1,471,900 vs fixed costs £98,200/£99,750 | fixed |
| P2_SET_796 | 15 | wage bill £1,117,500/£1,206,900 vs fixed costs £170,600/£175,685 | fixed |
| P2_SET_797 | 15 | wage bill £1,000,000/£1,120,000 vs fixed costs £268,400/£271,100 | fixed |
| P2_SET_798 | 15 | wage bill £1,224,300/£1,261,400 vs fixed costs £172,200/£183,400 | fixed |
| P2_SET_799 | 15 | wage bill £684,200/£684,200 vs fixed costs £285,500/£325,444 | fixed |
| P2_SET_800 | 15 | wage bill £1,528,800/£1,556,100 vs fixed costs £203,400/£224,835 | fixed |
| P2_SET_801 | 15 | wage bill $479,600/$523,200 vs fixed costs $131,000/$132,300 | fixed |
| P2_SET_802 | 15 | wage bill $674,400/$730,600 vs fixed costs $297,900/$300,900 | fixed |
| P2_SET_803 | 15 | wage bill $910,000/$910,000 vs fixed costs $73,200/$77,632 | fixed |
| P2_SET_804 | 15 | wage bill $624,400/$624,400 vs fixed costs $102,600/$103,275 | fixed |
| P2_SET_805 | 15 | wage bill $336,000/$364,000 vs fixed costs $73,800/$84,116 | fixed |
| P2_SET_806 | 15 | wage bill $1,724,800/$1,764,000 vs fixed costs $126,700/$128,925 | fixed |
| P2_SET_807 | 15 | wage bill $840,000/$868,000 vs fixed costs $160,400/$163,614 | fixed |
| P2_SET_808 | 15 | wage bill $946,400/$946,400 vs fixed costs $67,500/$74,900 | fixed |
| P2_SET_809 | 15 | wage bill €995,200/€995,200 vs fixed costs €216,100/€219,600 | fixed |
| P2_SET_811 | 15 | wage bill €351,600/€380,900 vs fixed costs €351,100/€389,610 | fixed |
| P2_SET_812 | 15 | wage bill €494,000/€570,000 vs fixed costs €72,500/€74,001 | fixed |
| P2_SET_813 | 15 | wage bill €902,000/€943,000 vs fixed costs €178,000/€183,690 | fixed |
| P2_SET_815 | 15 | wage bill €1,271,000/€1,271,000 vs fixed costs €382,600/€416,925 | fixed |
| P2_SET_817 | 15 | wage bill £573,800/£664,400 vs fixed costs £475,500/£489,800 | fixed |
| P2_SET_818 | 15 | wage bill £1,670,000/£1,703,400 vs fixed costs £93,400/£99,921 | fixed |
| P2_SET_819 | 15 | wage bill £586,500/£612,000 vs fixed costs £234,400/£267,050 | fixed |
| P2_SET_820 | 15 | wage bill £607,200/£662,400 vs fixed costs £88,200/£89,120 | fixed |
| P2_SET_821 | 15 | wage bill £655,200/£686,400 vs fixed costs £86,400/£96,012 | fixed |
| P2_SET_822 | 15 | wage bill £786,600/£786,600 vs fixed costs £249,200/£274,080 | fixed |
| P2_SET_823 | 15 | wage bill £598,400/£633,600 vs fixed costs £247,000/£269,360 | fixed |
| P2_SET_824 | 15 | wage bill £1,171,200/£1,171,200 vs fixed costs £372,900/£395,500 | fixed |
| P2_SET_825 | 15 | wage bill $1,036,000/$1,147,000 vs fixed costs $82,100/$82,908 | fixed |
| P2_SET_826 | 16 | wage bill $1,468,800/$1,509,600 vs fixed costs $144,600/$146,120 | fixed |
| P2_SET_827 | 16 | wage bill $438,400/$465,800 vs fixed costs $324,600/$344,100 | fixed |
| P2_SET_828 | 16 | wage bill $896,700/$896,700 vs fixed costs $107,600/$118,956 | fixed |
| P2_SET_829 | 16 | wage bill $439,200/$475,800 vs fixed costs $260,000/$265,210 | fixed |
| P2_SET_830 | 16 | wage bill $983,500/$1,011,600 vs fixed costs $206,200/$223,925 | fixed |
| P2_SET_831 | 16 | wage bill $802,200/$802,200 vs fixed costs $157,300/$172,825 | fixed |
| P2_SET_832 | 16 | wage bill $780,900/$904,200 vs fixed costs $139,500/$142,300 | fixed |
| P2_SET_834 | 16 | wage bill €828,000/€869,400 vs fixed costs €230,900/€258,070 | fixed |
| P2_SET_835 | 16 | wage bill €330,000/€420,000 vs fixed costs €67,700/€68,413 | fixed |
| P2_SET_836 | 16 | wage bill €1,116,000/€1,116,000 vs fixed costs €111,800/€113,985 | fixed |
| P2_SET_837 | 16 | wage bill €2,002,000/€2,002,000 vs fixed costs €198,500/€202,540 | fixed |
| P2_SET_838 | 16 | wage bill €316,800/€316,800 vs fixed costs €298,700/€301,710 | fixed |
| P2_SET_839 | 16 | wage bill €545,600/€545,600 vs fixed costs €280,100/€316,800 | fixed |
| P2_SET_840 | 16 | wage bill $729,600/$729,600 vs fixed costs $92,600/$98,212 | fixed |
| P2_SET_841 | 16 | wage bill £1,721,400/£1,721,400 vs fixed costs £109,700/£110,780 | fixed |
| P2_SET_843 | 16 | wage bill £874,200/£958,800 vs fixed costs £250,400/£253,170 | fixed |
| P2_SET_844 | 16 | wage bill £544,600/£583,500 vs fixed costs £220,500/£227,076 | fixed |
| P2_SET_845 | 16 | wage bill £2,781,200/£2,903,900 vs fixed costs £455,700/£468,990 | fixed |
| P2_SET_846 | 16 | wage bill £894,700/£972,500 vs fixed costs £108,100/£110,110 | fixed |
| P2_SET_849 | 16 | wage bill $622,500/$622,500 vs fixed costs $150,800/$161,130 | fixed |
| P2_SET_850 | 16 | wage bill $639,800/$639,800 vs fixed costs $69,400/$71,505 | fixed |
| P2_SET_851 | 16 | wage bill $469,200/$496,800 vs fixed costs $134,400/$138,744 | fixed |
| P2_SET_852 | 16 | wage bill $2,005,600/$2,049,200 vs fixed costs $193,100/$196,980 | fixed |
| P2_SET_853 | 16 | wage bill $785,000/$879,200 vs fixed costs $229,900/$236,964 | fixed |
| P2_SET_854 | 16 | wage bill $1,119,400/$1,119,400 vs fixed costs $96,100/$97,500 | fixed |
| P2_SET_856 | 16 | wage bill $580,800/$660,000 vs fixed costs $99,900/$101,835 | fixed |
| P2_SET_857 | 16 | wage bill €552,000/€621,000 vs fixed costs €132,100/€134,700 | fixed |
| P2_SET_858 | 16 | wage bill €484,800/€545,400 vs fixed costs €324,500/€327,250 | fixed |
| P2_SET_859 | 16 | wage bill €739,200/€739,200 vs fixed costs €94,800/€107,100 | fixed |
| P2_SET_860 | 16 | wage bill €1,505,200/€1,533,600 vs fixed costs €214,700/€234,270 | fixed |
| P2_SET_861 | 16 | wage bill €850,500/€850,500 vs fixed costs €71,500/€73,710 | fixed |
| P2_SET_862 | 16 | wage bill €715,300/€715,300 vs fixed costs €339,700/€387,300 | fixed |
| P2_SET_864 | 16 | wage bill $996,300/$1,070,100 vs fixed costs $217,100/$219,650 | fixed |
| P2_SET_865 | 16 | wage bill £837,000/£837,000 vs fixed costs £190,000/£203,320 | fixed |
| P2_SET_866 | 16 | wage bill £1,668,200/£1,668,200 vs fixed costs £145,700/£155,820 | fixed |
| P2_SET_867 | 16 | wage bill £1,549,800/£1,549,800 vs fixed costs £469,100/£478,500 | fixed |
| P2_SET_868 | 16 | wage bill £980,000/£1,015,000 vs fixed costs £174,400/£176,085 | fixed |
| P2_SET_869 | 16 | wage bill £999,600/£1,029,000 vs fixed costs £178,700/£181,935 | fixed |
| P2_SET_870 | 16 | wage bill £654,400/£654,400 vs fixed costs £72,700/£82,203 | fixed |
| P2_SET_871 | 16 | wage bill £660,600/£697,300 vs fixed costs £228,000/£241,740 | fixed |
| P2_SET_872 | 16 | wage bill £900,900/£900,900 vs fixed costs £214,800/£242,700 | fixed |
| P2_SET_873 | 16 | wage bill $1,128,600/$1,170,400 vs fixed costs $286,300/$303,160 | fixed |
| P2_SET_874 | 16 | wage bill $274,400/$308,700 vs fixed costs $165,300/$167,040 | fixed |
| P2_SET_875 | 16 | wage bill $1,450,800/$1,571,700 vs fixed costs $233,800/$250,530 | fixed |
| P2_SET_876 | 16 | wage bill $893,700/$959,900 vs fixed costs $171,400/$172,855 | fixed |
| P2_SET_878 | 16 | wage bill $795,600/$839,800 vs fixed costs $86,900/$88,620 | fixed |
| P2_SET_880 | 16 | wage bill $1,110,700/$1,149,000 vs fixed costs $237,600/$244,647 | fixed |
| P2_SET_881 | 17 | wage bill €1,902,600/€1,947,900 vs fixed costs €190,100/€205,905 | fixed |
| P2_SET_882 | 17 | wage bill €1,918,200/€2,001,600 vs fixed costs €146,100/€148,960 | fixed |
| P2_SET_883 | 17 | wage bill €485,800/€555,200 vs fixed costs €102,100/€105,135 | fixed |
| P2_SET_884 | 17 | wage bill €547,400/€586,500 vs fixed costs €329,800/€350,080 | fixed |
| P2_SET_885 | 17 | wage bill €862,600/€908,000 vs fixed costs €179,600/€201,178 | fixed |
| P2_SET_886 | 17 | wage bill €969,400/€969,400 vs fixed costs €262,200/€288,345 | fixed |
| P2_SET_887 | 17 | wage bill €684,800/€684,800 vs fixed costs €322,100/€331,800 | fixed |
| P2_SET_888 | 17 | wage bill $363,000/$435,600 vs fixed costs $109,000/$112,320 | fixed |
| P2_SET_889 | 17 | wage bill £726,400/£771,800 vs fixed costs £108,700/£123,915 | fixed |
| P2_SET_890 | 17 | wage bill £1,001,600/£1,064,200 vs fixed costs £324,100/£351,520 | fixed |
| P2_SET_891 | 17 | wage bill £379,000/£492,700 vs fixed costs £216,900/£223,000 | fixed |
| P2_SET_892 | 17 | wage bill £409,200/£477,400 vs fixed costs £371,400/£375,099 | fixed |
| P2_SET_893 | 17 | wage bill £1,647,000/£1,677,500 vs fixed costs £70,200/£70,920 | fixed |
| P2_SET_894 | 17 | wage bill £405,600/£436,800 vs fixed costs £143,500/£146,640 | fixed |
| P2_SET_895 | 17 | wage bill £600,000/£680,000 vs fixed costs £222,300/£224,466 | fixed |
| P2_SET_896 | 17 | wage bill £673,900/£703,200 vs fixed costs £98,200/£100,240 | fixed |
| P2_SET_897 | 17 | wage bill $888,000/$932,400 vs fixed costs $91,400/$92,330 | fixed |
| P2_SET_898 | 17 | wage bill $922,200/$1,017,600 vs fixed costs $107,600/$108,790 | fixed |
| P2_SET_899 | 17 | wage bill $988,000/$1,012,700 vs fixed costs $387,200/$391,600 | fixed |
| P2_SET_606 | 12 | wage bill 932,400/1,021,200 vs fixed costs 53,500/54,500 (bill is 18.74× fixed, revenue 239,320) | rewrite |
| P2_SET_634 | 12 | wage bill 298,100/379,400 vs fixed costs 47,800/48,804 (bill is 7.77× fixed, revenue 249,100) | rewrite |
| P2_SET_638 | 12 | wage bill 849,300/849,300 vs fixed costs 58,800/65,305 (bill is 13.01× fixed, revenue 221,400) | rewrite |
| P2_SET_640 | 12 | wage bill 1,323,000/1,323,000 vs fixed costs 64,900/71,988 (bill is 18.38× fixed, revenue 249,405) | rewrite |
| P2_SET_645 | 12 | wage bill 860,000/860,000 vs fixed costs 38,300/43,695 (bill is 19.68× fixed, revenue 131,220) | rewrite |
| P2_SET_660 | 12 | wage bill 740,000/777,000 vs fixed costs 64,800/65,400 (bill is 11.88× fixed, revenue 176,512) | rewrite |
| P2_SET_670 | 13 | wage bill 560,000/630,000 vs fixed costs 55,100/55,720 (bill is 11.31× fixed, revenue 167,195) | rewrite |
| P2_SET_673 | 13 | wage bill 1,048,800/1,092,500 vs fixed costs 55,000/60,000 (bill is 18.21× fixed, revenue 174,680) | rewrite |
| P2_SET_720 | 14 | wage bill 912,600/947,700 vs fixed costs 63,600/65,503 (bill is 14.47× fixed, revenue 198,672) | rewrite |
| P2_SET_738 | 14 | wage bill 716,800/716,800 vs fixed costs 60,700/64,155 (bill is 11.17× fixed, revenue 161,510) | rewrite |
| P2_SET_743 | 14 | wage bill 1,064,700/1,092,000 vs fixed costs 39,100/39,900 (bill is 27.37× fixed, revenue 190,570) | rewrite |
| P2_SET_745 | 14 | wage bill 550,200/550,200 vs fixed costs 42,500/42,912 (bill is 12.82× fixed, revenue 153,120) | rewrite |
| P2_SET_758 | 14 | wage bill 1,912,900/1,953,600 vs fixed costs 35,600/35,991 (bill is 54.28× fixed, revenue 194,720) | rewrite |
| P2_SET_764 | 14 | wage bill 1,261,500/1,261,500 vs fixed costs 61,900/67,875 (bill is 18.59× fixed, revenue 204,370) | rewrite |
| P2_SET_773 | 15 | wage bill 1,036,000/1,065,600 vs fixed costs 44,900/48,015 (bill is 22.19× fixed, revenue 125,700) | rewrite |
| P2_SET_778 | 15 | wage bill 335,000/435,500 vs fixed costs 40,100/41,250 (bill is 10.56× fixed, revenue 171,150) | rewrite |
| P2_SET_780 | 15 | wage bill 607,200/632,500 vs fixed costs 49,500/54,502 (bill is 11.61× fixed, revenue 150,110) | rewrite |
| P2_SET_783 | 15 | wage bill 671,400/671,400 vs fixed costs 39,200/44,460 (bill is 15.1× fixed, revenue 174,240) | rewrite |
| P2_SET_788 | 15 | wage bill 945,200/945,200 vs fixed costs 33,500/34,500 (bill is 27.4× fixed, revenue 152,790) | rewrite |
| P2_SET_795 | 15 | wage bill 537,200/600,400 vs fixed costs 32,300/32,591 (bill is 18.42× fixed, revenue 103,200) | rewrite |
| P2_SET_810 | 15 | wage bill 335,700/373,000 vs fixed costs 19,000/19,200 (bill is 19.43× fixed, revenue 80,104) | rewrite |
| P2_SET_814 | 15 | wage bill 771,800/817,200 vs fixed costs 56,900/60,885 (bill is 13.42× fixed, revenue 195,270) | rewrite |
| P2_SET_816 | 15 | wage bill 552,600/552,600 vs fixed costs 46,000/46,480 (bill is 11.89× fixed, revenue 228,165) | rewrite |
| P2_SET_833 | 16 | wage bill 2,065,000/2,188,900 vs fixed costs 46,100/46,592 (bill is 46.98× fixed, revenue 242,700) | rewrite |
| P2_SET_848 | 16 | wage bill 1,545,600/1,545,600 vs fixed costs 58,400/64,792 (bill is 23.85× fixed, revenue 202,085) | rewrite |
| P2_SET_855 | 16 | wage bill 832,600/941,200 vs fixed costs 32,800/33,495 (bill is 28.1× fixed, revenue 103,157) | rewrite |
| P2_SET_863 | 16 | wage bill 1,421,400/1,421,400 vs fixed costs 52,500/54,120 (bill is 26.26× fixed, revenue 199,710) | rewrite |
| P2_SET_879 | 16 | wage bill 840,000/920,000 vs fixed costs 43,100/43,890 (bill is 20.96× fixed, revenue 138,750) | rewrite |
| P2_SET_900 | 17 | wage bill 712,000/712,000 vs fixed costs 62,600/68,200 (bill is 10.44× fixed, revenue 120,705) | rewrite |
