/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 133.0, "minX": 0.0, "maxY": 7719.0, "series": [{"data": [[0.0, 133.0], [0.1, 134.0], [0.2, 134.0], [0.3, 134.0], [0.4, 134.0], [0.5, 134.0], [0.6, 134.0], [0.7, 134.0], [0.8, 134.0], [0.9, 134.0], [1.0, 134.0], [1.1, 134.0], [1.2, 135.0], [1.3, 135.0], [1.4, 135.0], [1.5, 135.0], [1.6, 135.0], [1.7, 135.0], [1.8, 135.0], [1.9, 135.0], [2.0, 135.0], [2.1, 135.0], [2.2, 135.0], [2.3, 135.0], [2.4, 135.0], [2.5, 135.0], [2.6, 135.0], [2.7, 135.0], [2.8, 135.0], [2.9, 135.0], [3.0, 135.0], [3.1, 135.0], [3.2, 135.0], [3.3, 135.0], [3.4, 136.0], [3.5, 136.0], [3.6, 136.0], [3.7, 136.0], [3.8, 136.0], [3.9, 136.0], [4.0, 136.0], [4.1, 136.0], [4.2, 136.0], [4.3, 136.0], [4.4, 136.0], [4.5, 136.0], [4.6, 136.0], [4.7, 136.0], [4.8, 136.0], [4.9, 136.0], [5.0, 136.0], [5.1, 136.0], [5.2, 136.0], [5.3, 136.0], [5.4, 136.0], [5.5, 136.0], [5.6, 136.0], [5.7, 136.0], [5.8, 136.0], [5.9, 137.0], [6.0, 137.0], [6.1, 137.0], [6.2, 137.0], [6.3, 137.0], [6.4, 137.0], [6.5, 137.0], [6.6, 137.0], [6.7, 137.0], [6.8, 137.0], [6.9, 137.0], [7.0, 137.0], [7.1, 137.0], [7.2, 137.0], [7.3, 137.0], [7.4, 137.0], [7.5, 137.0], [7.6, 137.0], [7.7, 138.0], [7.8, 138.0], [7.9, 138.0], [8.0, 138.0], [8.1, 138.0], [8.2, 138.0], [8.3, 138.0], [8.4, 138.0], [8.5, 138.0], [8.6, 138.0], [8.7, 138.0], [8.8, 138.0], [8.9, 138.0], [9.0, 138.0], [9.1, 138.0], [9.2, 138.0], [9.3, 138.0], [9.4, 139.0], [9.5, 139.0], [9.6, 139.0], [9.7, 139.0], [9.8, 139.0], [9.9, 139.0], [10.0, 139.0], [10.1, 139.0], [10.2, 139.0], [10.3, 139.0], [10.4, 139.0], [10.5, 139.0], [10.6, 139.0], [10.7, 139.0], [10.8, 140.0], [10.9, 140.0], [11.0, 140.0], [11.1, 140.0], [11.2, 140.0], [11.3, 140.0], [11.4, 140.0], [11.5, 140.0], [11.6, 140.0], [11.7, 140.0], [11.8, 141.0], [11.9, 141.0], [12.0, 141.0], [12.1, 141.0], [12.2, 141.0], [12.3, 141.0], [12.4, 141.0], [12.5, 141.0], [12.6, 141.0], [12.7, 142.0], [12.8, 142.0], [12.9, 142.0], [13.0, 142.0], [13.1, 142.0], [13.2, 142.0], [13.3, 142.0], [13.4, 143.0], [13.5, 143.0], [13.6, 143.0], [13.7, 143.0], [13.8, 143.0], [13.9, 143.0], [14.0, 143.0], [14.1, 144.0], [14.2, 144.0], [14.3, 144.0], [14.4, 145.0], [14.5, 145.0], [14.6, 145.0], [14.7, 146.0], [14.8, 146.0], [14.9, 146.0], [15.0, 146.0], [15.1, 147.0], [15.2, 147.0], [15.3, 147.0], [15.4, 148.0], [15.5, 148.0], [15.6, 148.0], [15.7, 149.0], [15.8, 149.0], [15.9, 149.0], [16.0, 150.0], [16.1, 150.0], [16.2, 151.0], [16.3, 151.0], [16.4, 152.0], [16.5, 152.0], [16.6, 153.0], [16.7, 154.0], [16.8, 154.0], [16.9, 155.0], [17.0, 156.0], [17.1, 156.0], [17.2, 157.0], [17.3, 158.0], [17.4, 159.0], [17.5, 159.0], [17.6, 160.0], [17.7, 161.0], [17.8, 162.0], [17.9, 162.0], [18.0, 164.0], [18.1, 165.0], [18.2, 166.0], [18.3, 167.0], [18.4, 168.0], [18.5, 169.0], [18.6, 171.0], [18.7, 172.0], [18.8, 173.0], [18.9, 175.0], [19.0, 176.0], [19.1, 178.0], [19.2, 180.0], [19.3, 182.0], [19.4, 183.0], [19.5, 184.0], [19.6, 187.0], [19.7, 188.0], [19.8, 189.0], [19.9, 190.0], [20.0, 192.0], [20.1, 193.0], [20.2, 194.0], [20.3, 195.0], [20.4, 196.0], [20.5, 199.0], [20.6, 200.0], [20.7, 202.0], [20.8, 204.0], [20.9, 206.0], [21.0, 208.0], [21.1, 211.0], [21.2, 214.0], [21.3, 215.0], [21.4, 216.0], [21.5, 218.0], [21.6, 219.0], [21.7, 220.0], [21.8, 222.0], [21.9, 224.0], [22.0, 225.0], [22.1, 227.0], [22.2, 228.0], [22.3, 229.0], [22.4, 231.0], [22.5, 233.0], [22.6, 235.0], [22.7, 238.0], [22.8, 240.0], [22.9, 242.0], [23.0, 244.0], [23.1, 246.0], [23.2, 248.0], [23.3, 250.0], [23.4, 252.0], [23.5, 254.0], [23.6, 257.0], [23.7, 260.0], [23.8, 263.0], [23.9, 265.0], [24.0, 266.0], [24.1, 270.0], [24.2, 271.0], [24.3, 273.0], [24.4, 275.0], [24.5, 277.0], [24.6, 280.0], [24.7, 282.0], [24.8, 284.0], [24.9, 286.0], [25.0, 289.0], [25.1, 291.0], [25.2, 294.0], [25.3, 297.0], [25.4, 300.0], [25.5, 302.0], [25.6, 304.0], [25.7, 306.0], [25.8, 310.0], [25.9, 312.0], [26.0, 315.0], [26.1, 318.0], [26.2, 321.0], [26.3, 324.0], [26.4, 327.0], [26.5, 330.0], [26.6, 333.0], [26.7, 334.0], [26.8, 335.0], [26.9, 335.0], [27.0, 335.0], [27.1, 335.0], [27.2, 335.0], [27.3, 335.0], [27.4, 335.0], [27.5, 335.0], [27.6, 335.0], [27.7, 336.0], [27.8, 336.0], [27.9, 336.0], [28.0, 336.0], [28.1, 336.0], [28.2, 336.0], [28.3, 336.0], [28.4, 336.0], [28.5, 336.0], [28.6, 336.0], [28.7, 336.0], [28.8, 336.0], [28.9, 336.0], [29.0, 336.0], [29.1, 336.0], [29.2, 337.0], [29.3, 337.0], [29.4, 337.0], [29.5, 337.0], [29.6, 337.0], [29.7, 337.0], [29.8, 337.0], [29.9, 337.0], [30.0, 337.0], [30.1, 337.0], [30.2, 337.0], [30.3, 337.0], [30.4, 337.0], [30.5, 337.0], [30.6, 338.0], [30.7, 338.0], [30.8, 338.0], [30.9, 338.0], [31.0, 338.0], [31.1, 338.0], [31.2, 338.0], [31.3, 338.0], [31.4, 338.0], [31.5, 338.0], [31.6, 338.0], [31.7, 338.0], [31.8, 339.0], [31.9, 339.0], [32.0, 339.0], [32.1, 339.0], [32.2, 339.0], [32.3, 339.0], [32.4, 339.0], [32.5, 339.0], [32.6, 339.0], [32.7, 339.0], [32.8, 340.0], [32.9, 340.0], [33.0, 340.0], [33.1, 340.0], [33.2, 340.0], [33.3, 340.0], [33.4, 340.0], [33.5, 340.0], [33.6, 340.0], [33.7, 341.0], [33.8, 341.0], [33.9, 341.0], [34.0, 341.0], [34.1, 341.0], [34.2, 341.0], [34.3, 341.0], [34.4, 341.0], [34.5, 341.0], [34.6, 342.0], [34.7, 342.0], [34.8, 342.0], [34.9, 342.0], [35.0, 342.0], [35.1, 342.0], [35.2, 342.0], [35.3, 342.0], [35.4, 343.0], [35.5, 343.0], [35.6, 343.0], [35.7, 343.0], [35.8, 343.0], [35.9, 343.0], [36.0, 344.0], [36.1, 344.0], [36.2, 344.0], [36.3, 344.0], [36.4, 344.0], [36.5, 344.0], [36.6, 345.0], [36.7, 345.0], [36.8, 345.0], [36.9, 345.0], [37.0, 345.0], [37.1, 346.0], [37.2, 346.0], [37.3, 346.0], [37.4, 346.0], [37.5, 346.0], [37.6, 347.0], [37.7, 347.0], [37.8, 347.0], [37.9, 347.0], [38.0, 348.0], [38.1, 348.0], [38.2, 348.0], [38.3, 349.0], [38.4, 349.0], [38.5, 349.0], [38.6, 350.0], [38.7, 350.0], [38.8, 351.0], [38.9, 351.0], [39.0, 351.0], [39.1, 352.0], [39.2, 352.0], [39.3, 353.0], [39.4, 353.0], [39.5, 354.0], [39.6, 354.0], [39.7, 355.0], [39.8, 356.0], [39.9, 356.0], [40.0, 357.0], [40.1, 357.0], [40.2, 358.0], [40.3, 359.0], [40.4, 360.0], [40.5, 360.0], [40.6, 361.0], [40.7, 362.0], [40.8, 363.0], [40.9, 364.0], [41.0, 365.0], [41.1, 365.0], [41.2, 367.0], [41.3, 368.0], [41.4, 369.0], [41.5, 370.0], [41.6, 370.0], [41.7, 371.0], [41.8, 372.0], [41.9, 373.0], [42.0, 374.0], [42.1, 375.0], [42.2, 376.0], [42.3, 377.0], [42.4, 378.0], [42.5, 379.0], [42.6, 380.0], [42.7, 381.0], [42.8, 383.0], [42.9, 385.0], [43.0, 385.0], [43.1, 387.0], [43.2, 387.0], [43.3, 389.0], [43.4, 390.0], [43.5, 391.0], [43.6, 393.0], [43.7, 394.0], [43.8, 395.0], [43.9, 396.0], [44.0, 397.0], [44.1, 398.0], [44.2, 400.0], [44.3, 401.0], [44.4, 403.0], [44.5, 404.0], [44.6, 405.0], [44.7, 407.0], [44.8, 408.0], [44.9, 409.0], [45.0, 410.0], [45.1, 411.0], [45.2, 412.0], [45.3, 414.0], [45.4, 415.0], [45.5, 418.0], [45.6, 419.0], [45.7, 420.0], [45.8, 423.0], [45.9, 425.0], [46.0, 426.0], [46.1, 427.0], [46.2, 430.0], [46.3, 432.0], [46.4, 434.0], [46.5, 436.0], [46.6, 438.0], [46.7, 439.0], [46.8, 441.0], [46.9, 443.0], [47.0, 444.0], [47.1, 446.0], [47.2, 448.0], [47.3, 449.0], [47.4, 451.0], [47.5, 452.0], [47.6, 454.0], [47.7, 456.0], [47.8, 458.0], [47.9, 459.0], [48.0, 460.0], [48.1, 461.0], [48.2, 463.0], [48.3, 464.0], [48.4, 465.0], [48.5, 467.0], [48.6, 468.0], [48.7, 470.0], [48.8, 472.0], [48.9, 474.0], [49.0, 475.0], [49.1, 478.0], [49.2, 479.0], [49.3, 481.0], [49.4, 483.0], [49.5, 484.0], [49.6, 485.0], [49.7, 487.0], [49.8, 489.0], [49.9, 491.0], [50.0, 493.0], [50.1, 494.0], [50.2, 496.0], [50.3, 498.0], [50.4, 500.0], [50.5, 502.0], [50.6, 503.0], [50.7, 505.0], [50.8, 507.0], [50.9, 509.0], [51.0, 510.0], [51.1, 512.0], [51.2, 514.0], [51.3, 516.0], [51.4, 518.0], [51.5, 520.0], [51.6, 522.0], [51.7, 524.0], [51.8, 525.0], [51.9, 526.0], [52.0, 528.0], [52.1, 531.0], [52.2, 532.0], [52.3, 534.0], [52.4, 535.0], [52.5, 536.0], [52.6, 537.0], [52.7, 539.0], [52.8, 541.0], [52.9, 544.0], [53.0, 546.0], [53.1, 548.0], [53.2, 549.0], [53.3, 550.0], [53.4, 551.0], [53.5, 553.0], [53.6, 554.0], [53.7, 556.0], [53.8, 558.0], [53.9, 560.0], [54.0, 562.0], [54.1, 564.0], [54.2, 566.0], [54.3, 568.0], [54.4, 569.0], [54.5, 572.0], [54.6, 573.0], [54.7, 577.0], [54.8, 579.0], [54.9, 581.0], [55.0, 583.0], [55.1, 585.0], [55.2, 586.0], [55.3, 588.0], [55.4, 591.0], [55.5, 594.0], [55.6, 595.0], [55.7, 598.0], [55.8, 600.0], [55.9, 601.0], [56.0, 605.0], [56.1, 606.0], [56.2, 609.0], [56.3, 612.0], [56.4, 614.0], [56.5, 616.0], [56.6, 617.0], [56.7, 620.0], [56.8, 622.0], [56.9, 624.0], [57.0, 626.0], [57.1, 628.0], [57.2, 630.0], [57.3, 634.0], [57.4, 635.0], [57.5, 637.0], [57.6, 639.0], [57.7, 642.0], [57.8, 644.0], [57.9, 645.0], [58.0, 648.0], [58.1, 649.0], [58.2, 651.0], [58.3, 653.0], [58.4, 655.0], [58.5, 657.0], [58.6, 660.0], [58.7, 662.0], [58.8, 665.0], [58.9, 668.0], [59.0, 670.0], [59.1, 673.0], [59.2, 675.0], [59.3, 677.0], [59.4, 679.0], [59.5, 681.0], [59.6, 683.0], [59.7, 685.0], [59.8, 688.0], [59.9, 690.0], [60.0, 691.0], [60.1, 694.0], [60.2, 696.0], [60.3, 698.0], [60.4, 700.0], [60.5, 702.0], [60.6, 704.0], [60.7, 707.0], [60.8, 710.0], [60.9, 712.0], [61.0, 714.0], [61.1, 717.0], [61.2, 718.0], [61.3, 719.0], [61.4, 723.0], [61.5, 726.0], [61.6, 727.0], [61.7, 729.0], [61.8, 731.0], [61.9, 734.0], [62.0, 735.0], [62.1, 737.0], [62.2, 739.0], [62.3, 742.0], [62.4, 744.0], [62.5, 747.0], [62.6, 749.0], [62.7, 751.0], [62.8, 752.0], [62.9, 754.0], [63.0, 756.0], [63.1, 758.0], [63.2, 760.0], [63.3, 762.0], [63.4, 764.0], [63.5, 766.0], [63.6, 768.0], [63.7, 769.0], [63.8, 772.0], [63.9, 774.0], [64.0, 775.0], [64.1, 777.0], [64.2, 779.0], [64.3, 781.0], [64.4, 783.0], [64.5, 785.0], [64.6, 787.0], [64.7, 790.0], [64.8, 793.0], [64.9, 795.0], [65.0, 797.0], [65.1, 799.0], [65.2, 802.0], [65.3, 804.0], [65.4, 805.0], [65.5, 808.0], [65.6, 811.0], [65.7, 813.0], [65.8, 814.0], [65.9, 818.0], [66.0, 820.0], [66.1, 823.0], [66.2, 825.0], [66.3, 827.0], [66.4, 829.0], [66.5, 831.0], [66.6, 833.0], [66.7, 835.0], [66.8, 837.0], [66.9, 840.0], [67.0, 842.0], [67.1, 843.0], [67.2, 846.0], [67.3, 848.0], [67.4, 851.0], [67.5, 854.0], [67.6, 856.0], [67.7, 858.0], [67.8, 860.0], [67.9, 862.0], [68.0, 865.0], [68.1, 867.0], [68.2, 869.0], [68.3, 872.0], [68.4, 875.0], [68.5, 877.0], [68.6, 879.0], [68.7, 882.0], [68.8, 883.0], [68.9, 885.0], [69.0, 887.0], [69.1, 889.0], [69.2, 893.0], [69.3, 895.0], [69.4, 897.0], [69.5, 900.0], [69.6, 904.0], [69.7, 906.0], [69.8, 907.0], [69.9, 910.0], [70.0, 912.0], [70.1, 915.0], [70.2, 918.0], [70.3, 920.0], [70.4, 923.0], [70.5, 925.0], [70.6, 927.0], [70.7, 929.0], [70.8, 932.0], [70.9, 934.0], [71.0, 937.0], [71.1, 939.0], [71.2, 942.0], [71.3, 945.0], [71.4, 948.0], [71.5, 950.0], [71.6, 953.0], [71.7, 955.0], [71.8, 958.0], [71.9, 959.0], [72.0, 962.0], [72.1, 964.0], [72.2, 967.0], [72.3, 969.0], [72.4, 970.0], [72.5, 973.0], [72.6, 975.0], [72.7, 977.0], [72.8, 981.0], [72.9, 984.0], [73.0, 987.0], [73.1, 990.0], [73.2, 992.0], [73.3, 995.0], [73.4, 996.0], [73.5, 998.0], [73.6, 1001.0], [73.7, 1003.0], [73.8, 1006.0], [73.9, 1010.0], [74.0, 1014.0], [74.1, 1017.0], [74.2, 1021.0], [74.3, 1024.0], [74.4, 1026.0], [74.5, 1028.0], [74.6, 1031.0], [74.7, 1035.0], [74.8, 1037.0], [74.9, 1041.0], [75.0, 1044.0], [75.1, 1048.0], [75.2, 1051.0], [75.3, 1054.0], [75.4, 1057.0], [75.5, 1060.0], [75.6, 1063.0], [75.7, 1068.0], [75.8, 1070.0], [75.9, 1073.0], [76.0, 1077.0], [76.1, 1081.0], [76.2, 1085.0], [76.3, 1087.0], [76.4, 1090.0], [76.5, 1095.0], [76.6, 1098.0], [76.7, 1102.0], [76.8, 1105.0], [76.9, 1108.0], [77.0, 1110.0], [77.1, 1113.0], [77.2, 1117.0], [77.3, 1120.0], [77.4, 1124.0], [77.5, 1127.0], [77.6, 1130.0], [77.7, 1133.0], [77.8, 1136.0], [77.9, 1139.0], [78.0, 1141.0], [78.1, 1144.0], [78.2, 1148.0], [78.3, 1151.0], [78.4, 1155.0], [78.5, 1158.0], [78.6, 1162.0], [78.7, 1166.0], [78.8, 1170.0], [78.9, 1172.0], [79.0, 1179.0], [79.1, 1183.0], [79.2, 1187.0], [79.3, 1190.0], [79.4, 1193.0], [79.5, 1198.0], [79.6, 1200.0], [79.7, 1204.0], [79.8, 1208.0], [79.9, 1211.0], [80.0, 1214.0], [80.1, 1217.0], [80.2, 1222.0], [80.3, 1225.0], [80.4, 1228.0], [80.5, 1232.0], [80.6, 1236.0], [80.7, 1241.0], [80.8, 1245.0], [80.9, 1249.0], [81.0, 1253.0], [81.1, 1257.0], [81.2, 1260.0], [81.3, 1262.0], [81.4, 1266.0], [81.5, 1272.0], [81.6, 1276.0], [81.7, 1279.0], [81.8, 1286.0], [81.9, 1291.0], [82.0, 1296.0], [82.1, 1300.0], [82.2, 1306.0], [82.3, 1309.0], [82.4, 1313.0], [82.5, 1316.0], [82.6, 1320.0], [82.7, 1325.0], [82.8, 1331.0], [82.9, 1334.0], [83.0, 1338.0], [83.1, 1341.0], [83.2, 1344.0], [83.3, 1348.0], [83.4, 1354.0], [83.5, 1359.0], [83.6, 1364.0], [83.7, 1369.0], [83.8, 1373.0], [83.9, 1378.0], [84.0, 1382.0], [84.1, 1387.0], [84.2, 1392.0], [84.3, 1397.0], [84.4, 1400.0], [84.5, 1406.0], [84.6, 1409.0], [84.7, 1413.0], [84.8, 1418.0], [84.9, 1424.0], [85.0, 1429.0], [85.1, 1434.0], [85.2, 1440.0], [85.3, 1444.0], [85.4, 1450.0], [85.5, 1454.0], [85.6, 1459.0], [85.7, 1464.0], [85.8, 1468.0], [85.9, 1473.0], [86.0, 1478.0], [86.1, 1482.0], [86.2, 1491.0], [86.3, 1495.0], [86.4, 1501.0], [86.5, 1504.0], [86.6, 1511.0], [86.7, 1520.0], [86.8, 1525.0], [86.9, 1529.0], [87.0, 1535.0], [87.1, 1541.0], [87.2, 1546.0], [87.3, 1553.0], [87.4, 1559.0], [87.5, 1565.0], [87.6, 1572.0], [87.7, 1578.0], [87.8, 1582.0], [87.9, 1587.0], [88.0, 1592.0], [88.1, 1598.0], [88.2, 1601.0], [88.3, 1608.0], [88.4, 1614.0], [88.5, 1620.0], [88.6, 1626.0], [88.7, 1633.0], [88.8, 1641.0], [88.9, 1648.0], [89.0, 1655.0], [89.1, 1661.0], [89.2, 1665.0], [89.3, 1675.0], [89.4, 1684.0], [89.5, 1691.0], [89.6, 1697.0], [89.7, 1705.0], [89.8, 1714.0], [89.9, 1722.0], [90.0, 1728.0], [90.1, 1734.0], [90.2, 1743.0], [90.3, 1750.0], [90.4, 1756.0], [90.5, 1765.0], [90.6, 1773.0], [90.7, 1781.0], [90.8, 1790.0], [90.9, 1800.0], [91.0, 1807.0], [91.1, 1814.0], [91.2, 1819.0], [91.3, 1830.0], [91.4, 1837.0], [91.5, 1842.0], [91.6, 1854.0], [91.7, 1861.0], [91.8, 1869.0], [91.9, 1875.0], [92.0, 1884.0], [92.1, 1896.0], [92.2, 1903.0], [92.3, 1909.0], [92.4, 1923.0], [92.5, 1932.0], [92.6, 1942.0], [92.7, 1953.0], [92.8, 1965.0], [92.9, 1979.0], [93.0, 1989.0], [93.1, 1998.0], [93.2, 2003.0], [93.3, 2016.0], [93.4, 2029.0], [93.5, 2043.0], [93.6, 2054.0], [93.7, 2064.0], [93.8, 2081.0], [93.9, 2089.0], [94.0, 2106.0], [94.1, 2120.0], [94.2, 2129.0], [94.3, 2145.0], [94.4, 2159.0], [94.5, 2173.0], [94.6, 2186.0], [94.7, 2199.0], [94.8, 2215.0], [94.9, 2229.0], [95.0, 2245.0], [95.1, 2258.0], [95.2, 2274.0], [95.3, 2290.0], [95.4, 2305.0], [95.5, 2329.0], [95.6, 2342.0], [95.7, 2363.0], [95.8, 2383.0], [95.9, 2395.0], [96.0, 2415.0], [96.1, 2431.0], [96.2, 2452.0], [96.3, 2485.0], [96.4, 2505.0], [96.5, 2528.0], [96.6, 2546.0], [96.7, 2566.0], [96.8, 2598.0], [96.9, 2626.0], [97.0, 2654.0], [97.1, 2681.0], [97.2, 2706.0], [97.3, 2740.0], [97.4, 2770.0], [97.5, 2792.0], [97.6, 2819.0], [97.7, 2837.0], [97.8, 2877.0], [97.9, 2928.0], [98.0, 2965.0], [98.1, 3009.0], [98.2, 3050.0], [98.3, 3085.0], [98.4, 3128.0], [98.5, 3194.0], [98.6, 3225.0], [98.7, 3290.0], [98.8, 3387.0], [98.9, 3455.0], [99.0, 3552.0], [99.1, 3583.0], [99.2, 3713.0], [99.3, 3777.0], [99.4, 3916.0], [99.5, 4021.0], [99.6, 4156.0], [99.7, 4344.0], [99.8, 4666.0], [99.9, 5198.0], [100.0, 7719.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 100.0, "maxY": 3700.0, "series": [{"data": [[600.0, 823.0], [700.0, 856.0], [800.0, 779.0], [900.0, 736.0], [1000.0, 558.0], [1100.0, 529.0], [1200.0, 454.0], [1300.0, 408.0], [1400.0, 360.0], [1500.0, 319.0], [1600.0, 274.0], [1700.0, 224.0], [1800.0, 227.0], [1900.0, 173.0], [2000.0, 157.0], [2100.0, 128.0], [2300.0, 98.0], [2200.0, 123.0], [2400.0, 81.0], [2500.0, 76.0], [2600.0, 66.0], [2700.0, 64.0], [2800.0, 59.0], [2900.0, 39.0], [3000.0, 45.0], [3100.0, 36.0], [3300.0, 21.0], [3200.0, 32.0], [3400.0, 22.0], [3500.0, 33.0], [3700.0, 23.0], [3600.0, 13.0], [3800.0, 10.0], [3900.0, 19.0], [4000.0, 9.0], [4100.0, 19.0], [4300.0, 11.0], [4200.0, 5.0], [4600.0, 5.0], [4400.0, 2.0], [4500.0, 6.0], [4800.0, 3.0], [4700.0, 3.0], [5100.0, 5.0], [4900.0, 3.0], [5000.0, 4.0], [5200.0, 1.0], [5300.0, 1.0], [5400.0, 1.0], [5600.0, 2.0], [5800.0, 2.0], [6100.0, 2.0], [6000.0, 1.0], [6200.0, 1.0], [6300.0, 1.0], [6600.0, 1.0], [6400.0, 1.0], [6800.0, 1.0], [7100.0, 1.0], [7300.0, 1.0], [7700.0, 1.0], [100.0, 3700.0], [200.0, 871.0], [300.0, 3384.0], [400.0, 1114.0], [500.0, 973.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 7700.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 140.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 9015.0, "series": [{"data": [[0.0, 9015.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 6406.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 2439.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 140.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 13.58563535911601, "minX": 1.76073912E12, "maxY": 50.0, "series": [{"data": [[1.7607393E12, 50.0], [1.76073948E12, 13.58563535911601], [1.76073912E12, 14.187675070028003], [1.76073918E12, 34.924170616113706], [1.76073936E12, 48.59555320275278], [1.76073942E12, 32.28307692307696], [1.76073924E12, 49.69119958093245]], "isOverall": false, "label": "Thread Group", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76073948E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -10800000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 478.6, "minX": 1.0, "maxY": 1242.0, "series": [{"data": [[2.0, 478.6], [3.0, 1242.0], [4.0, 778.388888888889], [5.0, 788.5384615384617], [6.0, 707.8421052631578], [7.0, 753.6333333333334], [8.0, 1031.1388888888887], [9.0, 769.9718309859155], [10.0, 732.9638554216868], [11.0, 732.7313432835822], [12.0, 634.7651515151515], [13.0, 699.6956521739129], [14.0, 756.2666666666667], [15.0, 703.7285714285717], [16.0, 686.6999999999999], [17.0, 682.3880597014925], [18.0, 762.084745762712], [19.0, 771.7206477732791], [20.0, 684.7063829787235], [21.0, 812.8053691275167], [22.0, 623.5360824742269], [23.0, 669.801724137931], [24.0, 675.8333333333333], [25.0, 755.4775280898875], [26.0, 645.3651315789476], [27.0, 716.0], [28.0, 729.542857142857], [29.0, 718.1764705882351], [30.0, 648.3515981735158], [31.0, 657.9591836734694], [32.0, 853.310344827586], [33.0, 753.9076086956528], [34.0, 781.6610169491529], [35.0, 662.0810810810813], [36.0, 803.4811932555112], [37.0, 602.4202334630353], [38.0, 804.9999999999999], [39.0, 675.1617647058824], [40.0, 781.125], [41.0, 669.9890410958902], [42.0, 709.4306569343069], [43.0, 605.3622291021668], [44.0, 837.3193277310921], [45.0, 786.7957446808513], [46.0, 791.3605442176871], [47.0, 710.4331619537281], [48.0, 768.1221719457016], [49.0, 723.2091917591134], [50.0, 814.3594333406543], [1.0, 948.5]], "isOverall": false, "label": "HTTP Request", "isController": false}, {"data": [[41.898000000000074, 770.0564999999987]], "isOverall": false, "label": "HTTP Request-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 1415.5, "minX": 1.76073912E12, "maxY": 32679.966666666667, "series": [{"data": [[1.7607393E12, 31003.316666666666], [1.76073948E12, 6220.95], [1.76073912E12, 6119.266666666666], [1.76073918E12, 23511.6], [1.76073936E12, 32396.766666666666], [1.76073942E12, 22320.866666666665], [1.76073924E12, 32679.966666666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7607393E12, 7185.466666666666], [1.76073948E12, 1436.6333333333334], [1.76073912E12, 1415.5], [1.76073918E12, 5439.433333333333], [1.76073936E12, 7493.933333333333], [1.76073942E12, 5157.566666666667], [1.76073924E12, 7571.466666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76073948E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -10800000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 688.5532212885154, "minX": 1.76073912E12, "maxY": 832.1672646977629, "series": [{"data": [[1.7607393E12, 832.1672646977629], [1.76073948E12, 786.8729281767967], [1.76073912E12, 688.5532212885154], [1.76073918E12, 722.9281808239145], [1.76073936E12, 780.4576495500262], [1.76073942E12, 730.8388461538474], [1.76073924E12, 773.4442116291266]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76073948E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -10800000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 688.5112044817932, "minX": 1.76073912E12, "maxY": 832.1650565829402, "series": [{"data": [[1.7607393E12, 832.1650565829402], [1.76073948E12, 786.870165745856], [1.76073912E12, 688.5112044817932], [1.76073918E12, 722.9165147648571], [1.76073936E12, 780.4550026469052], [1.76073942E12, 730.8369230769254], [1.76073924E12, 773.4376636982724]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76073948E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -10800000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 3.4972375690607738, "minX": 1.76073912E12, "maxY": 14.547619047619039, "series": [{"data": [[1.7607393E12, 5.963566105437485], [1.76073948E12, 3.4972375690607738], [1.76073912E12, 14.547619047619039], [1.76073918E12, 7.6893911775428005], [1.76073936E12, 5.9264160931709995], [1.76073942E12, 5.661538461538466], [1.76073924E12, 5.527501309586172]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76073948E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -10800000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 133.0, "minX": 1.76073912E12, "maxY": 7719.0, "series": [{"data": [[1.7607393E12, 7719.0], [1.76073948E12, 5198.0], [1.76073912E12, 3134.0], [1.76073918E12, 6112.0], [1.76073936E12, 6443.0], [1.76073942E12, 5649.0], [1.76073924E12, 7153.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7607393E12, 133.0], [1.76073948E12, 134.0], [1.76073912E12, 133.0], [1.76073918E12, 134.0], [1.76073936E12, 133.0], [1.76073942E12, 133.0], [1.76073924E12, 133.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7607393E12, 1863.0], [1.76073948E12, 1762.2000000000007], [1.76073912E12, 1487.3999999999999], [1.76073918E12, 1642.0], [1.76073936E12, 1747.0], [1.76073942E12, 1648.1999999999998], [1.76073924E12, 1759.5000000000005]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7607393E12, 3960.5500000000034], [1.76073948E12, 3560.12], [1.76073912E12, 2752.089999999999], [1.76073918E12, 3225.4599999999937], [1.76073936E12, 3468.199999999988], [1.76073942E12, 3427.8600000000033], [1.76073924E12, 3596.230000000001]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7607393E12, 548.0], [1.76073948E12, 479.0], [1.76073912E12, 459.0], [1.76073918E12, 454.0], [1.76073936E12, 506.0], [1.76073942E12, 460.5], [1.76073924E12, 494.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.7607393E12, 2472.75], [1.76073948E12, 2290.099999999999], [1.76073912E12, 1859.4499999999985], [1.76073918E12, 2094.7999999999993], [1.76073936E12, 2273.35], [1.76073942E12, 2126.5499999999997], [1.76073924E12, 2257.95]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76073948E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -10800000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 143.0, "minX": 1.0, "maxY": 1587.0, "series": [{"data": [[2.0, 833.0], [3.0, 639.0], [4.0, 387.5], [5.0, 397.0], [6.0, 810.0], [7.0, 411.0], [8.0, 523.0], [9.0, 519.0], [10.0, 390.5], [11.0, 724.0], [12.0, 584.0], [13.0, 599.5], [14.0, 620.5], [15.0, 711.0], [16.0, 352.0], [17.0, 482.0], [18.0, 338.0], [19.0, 502.0], [20.0, 549.0], [21.0, 601.0], [22.0, 481.0], [23.0, 492.0], [24.0, 473.0], [25.0, 572.5], [26.0, 494.5], [27.0, 363.5], [28.0, 516.0], [29.0, 502.0], [30.0, 450.0], [31.0, 644.0], [33.0, 593.5], [32.0, 744.0], [34.0, 421.0], [35.0, 514.0], [36.0, 649.5], [37.0, 395.5], [39.0, 362.0], [38.0, 502.5], [41.0, 647.5], [40.0, 504.5], [43.0, 652.5], [42.0, 775.0], [45.0, 560.5], [44.0, 554.0], [46.0, 582.0], [47.0, 464.0], [48.0, 561.0], [49.0, 574.0], [50.0, 383.0], [51.0, 485.0], [53.0, 498.0], [52.0, 556.5], [54.0, 584.5], [55.0, 502.0], [57.0, 434.5], [56.0, 435.5], [58.0, 480.0], [59.0, 609.0], [61.0, 440.0], [60.0, 468.0], [63.0, 504.0], [62.0, 478.0], [64.0, 516.0], [65.0, 408.0], [67.0, 516.0], [66.0, 448.0], [68.0, 415.0], [71.0, 462.0], [69.0, 471.5], [70.0, 684.5], [72.0, 398.0], [73.0, 494.0], [74.0, 496.0], [75.0, 447.0], [78.0, 444.5], [77.0, 475.0], [76.0, 441.0], [79.0, 411.5], [82.0, 414.0], [80.0, 410.0], [81.0, 478.0], [83.0, 709.0], [84.0, 459.0], [86.0, 406.0], [88.0, 450.5], [91.0, 449.0], [89.0, 353.0], [90.0, 591.0], [96.0, 347.5], [1.0, 947.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[2.0, 1419.0], [12.0, 732.0], [15.0, 1459.0], [20.0, 766.0], [21.0, 238.0], [28.0, 856.0], [30.0, 239.0], [31.0, 800.0], [35.0, 434.0], [34.0, 625.5], [36.0, 583.5], [37.0, 143.0], [41.0, 458.0], [40.0, 523.5], [43.0, 760.0], [42.0, 246.0], [44.0, 806.0], [45.0, 773.0], [46.0, 328.0], [47.0, 728.5], [48.0, 366.0], [50.0, 318.0], [51.0, 203.5], [53.0, 408.0], [52.0, 1094.0], [55.0, 715.0], [54.0, 809.5], [57.0, 1503.0], [56.0, 411.5], [59.0, 1019.0], [58.0, 151.0], [60.0, 1587.0], [61.0, 1205.5], [62.0, 980.0], [64.0, 511.0], [67.0, 403.5], [65.0, 418.0], [66.0, 636.0], [68.0, 978.0], [69.0, 1257.5], [71.0, 1341.0], [73.0, 670.0], [72.0, 332.0], [75.0, 701.0], [74.0, 395.0], [77.0, 622.0], [78.0, 492.0], [79.0, 968.5], [76.0, 837.0], [82.0, 454.0], [80.0, 482.0], [84.0, 252.0], [88.0, 477.0], [91.0, 666.0], [90.0, 1260.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 96.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 143.0, "minX": 1.0, "maxY": 1587.0, "series": [{"data": [[2.0, 833.0], [3.0, 639.0], [4.0, 387.5], [5.0, 397.0], [6.0, 810.0], [7.0, 411.0], [8.0, 523.0], [9.0, 519.0], [10.0, 390.5], [11.0, 724.0], [12.0, 584.0], [13.0, 599.5], [14.0, 620.5], [15.0, 711.0], [16.0, 352.0], [17.0, 482.0], [18.0, 338.0], [19.0, 502.0], [20.0, 549.0], [21.0, 601.0], [22.0, 481.0], [23.0, 492.0], [24.0, 473.0], [25.0, 572.5], [26.0, 494.5], [27.0, 363.5], [28.0, 516.0], [29.0, 502.0], [30.0, 450.0], [31.0, 644.0], [33.0, 593.5], [32.0, 744.0], [34.0, 421.0], [35.0, 514.0], [36.0, 649.5], [37.0, 395.5], [39.0, 362.0], [38.0, 502.5], [41.0, 647.5], [40.0, 504.5], [43.0, 652.5], [42.0, 775.0], [45.0, 560.5], [44.0, 554.0], [46.0, 582.0], [47.0, 464.0], [48.0, 561.0], [49.0, 574.0], [50.0, 383.0], [51.0, 485.0], [53.0, 498.0], [52.0, 556.5], [54.0, 584.5], [55.0, 502.0], [57.0, 434.5], [56.0, 435.5], [58.0, 480.0], [59.0, 609.0], [61.0, 440.0], [60.0, 468.0], [63.0, 504.0], [62.0, 478.0], [64.0, 516.0], [65.0, 408.0], [67.0, 516.0], [66.0, 448.0], [68.0, 415.0], [71.0, 462.0], [69.0, 471.5], [70.0, 684.5], [72.0, 398.0], [73.0, 494.0], [74.0, 496.0], [75.0, 447.0], [78.0, 444.5], [77.0, 475.0], [76.0, 441.0], [79.0, 411.5], [82.0, 414.0], [80.0, 410.0], [81.0, 478.0], [83.0, 709.0], [84.0, 459.0], [86.0, 406.0], [88.0, 450.5], [91.0, 449.0], [89.0, 353.0], [90.0, 591.0], [96.0, 347.5], [1.0, 947.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[2.0, 1419.0], [12.0, 732.0], [15.0, 1459.0], [20.0, 766.0], [21.0, 238.0], [28.0, 856.0], [30.0, 239.0], [31.0, 800.0], [35.0, 434.0], [34.0, 625.5], [36.0, 583.5], [37.0, 143.0], [41.0, 458.0], [40.0, 523.5], [43.0, 760.0], [42.0, 246.0], [44.0, 806.0], [45.0, 773.0], [46.0, 328.0], [47.0, 728.5], [48.0, 366.0], [50.0, 318.0], [51.0, 203.5], [53.0, 408.0], [52.0, 1094.0], [55.0, 715.0], [54.0, 809.5], [57.0, 1503.0], [56.0, 411.5], [59.0, 1019.0], [58.0, 151.0], [60.0, 1587.0], [61.0, 1205.5], [62.0, 980.0], [64.0, 511.0], [67.0, 403.5], [65.0, 418.0], [66.0, 636.0], [68.0, 978.0], [69.0, 1257.5], [71.0, 1341.0], [73.0, 670.0], [72.0, 332.0], [75.0, 701.0], [74.0, 395.0], [77.0, 622.0], [78.0, 492.0], [79.0, 968.5], [76.0, 837.0], [82.0, 454.0], [80.0, 482.0], [84.0, 252.0], [88.0, 477.0], [91.0, 666.0], [90.0, 1260.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 96.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 11.85, "minX": 1.76073912E12, "maxY": 64.05, "series": [{"data": [[1.7607393E12, 60.13333333333333], [1.76073948E12, 11.85], [1.76073912E12, 12.166666666666666], [1.76073918E12, 45.81666666666667], [1.76073936E12, 63.0], [1.76073942E12, 42.983333333333334], [1.76073924E12, 64.05]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76073948E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -10800000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 0.05, "minX": 1.76073912E12, "maxY": 63.0, "series": [{"data": [[1.7607393E12, 59.733333333333334], [1.76073948E12, 12.016666666666667], [1.76073912E12, 11.833333333333334], [1.76073918E12, 45.416666666666664], [1.76073936E12, 62.53333333333333], [1.76073942E12, 43.13333333333333], [1.76073924E12, 63.0]], "isOverall": false, "label": "200", "isController": false}, {"data": [[1.7607393E12, 0.65], [1.76073948E12, 0.05], [1.76073912E12, 0.06666666666666667], [1.76073918E12, 0.3], [1.76073936E12, 0.43333333333333335], [1.76073942E12, 0.2], [1.76073924E12, 0.6333333333333333]], "isOverall": false, "label": "502", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76073948E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -10800000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.05, "minX": 1.76073912E12, "maxY": 63.0, "series": [{"data": [[1.7607393E12, 59.733333333333334], [1.76073948E12, 12.016666666666667], [1.76073912E12, 11.833333333333334], [1.76073918E12, 45.416666666666664], [1.76073936E12, 62.53333333333333], [1.76073942E12, 43.13333333333333], [1.76073924E12, 63.0]], "isOverall": false, "label": "HTTP Request-success", "isController": false}, {"data": [[1.7607393E12, 0.65], [1.76073948E12, 0.05], [1.76073912E12, 0.06666666666666667], [1.76073918E12, 0.3], [1.76073936E12, 0.43333333333333335], [1.76073942E12, 0.2], [1.76073924E12, 0.6333333333333333]], "isOverall": false, "label": "HTTP Request-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76073948E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -10800000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.05, "minX": 1.76073912E12, "maxY": 63.0, "series": [{"data": [[1.7607393E12, 59.733333333333334], [1.76073948E12, 12.016666666666667], [1.76073912E12, 11.833333333333334], [1.76073918E12, 45.416666666666664], [1.76073936E12, 62.53333333333333], [1.76073942E12, 43.13333333333333], [1.76073924E12, 63.0]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.7607393E12, 0.65], [1.76073948E12, 0.05], [1.76073912E12, 0.06666666666666667], [1.76073918E12, 0.3], [1.76073936E12, 0.43333333333333335], [1.76073942E12, 0.2], [1.76073924E12, 0.6333333333333333]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76073948E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -10800000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

