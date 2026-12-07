// Invented parts, people and assignments. The cities are real, so the air miles are too.
// Positions use the Albers USA projection on a 975 x 610 canvas. Outline: us-atlas.

export const outline =
  'M780,466L787,486L806,514L820,544L824,575L820,586L807,590L762,533L759,505L740,491L727,487L714,501L696,488L664,490L646,489L625,495L619,499L634,522L608,515L601,523L579,506L571,513L541,510L522,517L510,530L477,547L468,576L474,595L452,592L434,584L428,559L412,541L405,522L390,506L366,505L357,522L330,504L323,480L296,452L264,448L263,458L247,456L208,450L142,412L145,407L99,402L97,382L82,362L65,349L49,344L50,328L35,296L40,286L31,274L36,257L29,255L20,229L24,209L18,197L31,173L33,160L33,140L45,121L65,71L71,70L64,65L66,23L97,39L102,38L100,14L184,36L198,39L265,52L377,66L479,71L511,71L520,77L540,78L563,87L596,91L582,98L560,121L576,115L585,123L619,101L615,112L644,121L670,111L683,115L694,128L663,127L638,140L632,153L642,148L631,195L634,212L640,230L652,228L659,198L652,184L655,160L674,142L675,133L697,140L702,162L694,177L710,168L722,191L708,222L726,227L756,209L768,200L780,186L775,176L809,169L819,161L815,146L832,124L858,118L886,111L891,102L900,86L899,67L906,48L930,50L939,80L957,95L950,106L918,131L910,150L909,155L909,166L922,178L913,186L911,183L910,182L902,193L874,208L900,202L886,213L869,216L869,217L867,221L873,237L865,257L849,246L849,246L850,244L864,270L863,280L857,301L855,284L839,266L844,284L827,274L825,279L846,287L849,305L859,316L847,333L866,335L833,384L823,386L814,404L786,435Z';

export const engineers = [
  {
    "name": "Asha",
    "city": "Phoenix",
    "x": 197,
    "y": 400
  },
  {
    "name": "Ben",
    "city": "Chicago",
    "x": 638,
    "y": 226
  },
  {
    "name": "Chloe",
    "city": "Atlanta",
    "x": 715,
    "y": 405
  },
  {
    "name": "Dev",
    "city": "San Jose",
    "x": 41,
    "y": 274
  }
];

export const parts: {
  name: string;
  city: string;
  x: number;
  y: number;
  owner: string;
  miles: Record<string, number>;
}[] = [
  {
    "name": "Brake caliper",
    "city": "Detroit",
    "x": 713,
    "y": 207,
    "owner": "Dev",
    "miles": {
      "Asha": 1687,
      "Ben": 237,
      "Chloe": 597,
      "Dev": 2071
    }
  },
  {
    "name": "Seat frame",
    "city": "Greenville",
    "x": 748,
    "y": 375,
    "owner": "Ben",
    "miles": {
      "Asha": 1694,
      "Ben": 562,
      "Chloe": 137,
      "Dev": 2196
    }
  },
  {
    "name": "Wiring harness",
    "city": "El Paso",
    "x": 297,
    "y": 453,
    "owner": "Chloe",
    "miles": {
      "Asha": 345,
      "Ben": 1251,
      "Chloe": 1289,
      "Dev": 956
    }
  },
  {
    "name": "Battery tray",
    "city": "Reno",
    "x": 90,
    "y": 235,
    "owner": "Ben",
    "miles": {
      "Asha": 601,
      "Ben": 1683,
      "Chloe": 1991,
      "Dev": 189
    }
  },
  {
    "name": "Headlamp",
    "city": "Columbus",
    "x": 721,
    "y": 261,
    "owner": "Asha",
    "miles": {
      "Asha": 1664,
      "Ben": 276,
      "Chloe": 436,
      "Dev": 2090
    }
  },
  {
    "name": "Window glass",
    "city": "Nashville",
    "x": 665,
    "y": 355,
    "owner": "Dev",
    "miles": {
      "Asha": 1443,
      "Ben": 398,
      "Chloe": 215,
      "Dev": 1934
    }
  },
  {
    "name": "Door seal",
    "city": "Dallas",
    "x": 483,
    "y": 440,
    "owner": "Asha",
    "miles": {
      "Asha": 884,
      "Ben": 805,
      "Chloe": 720,
      "Dev": 1449
    }
  },
  {
    "name": "Wheel",
    "city": "Salt Lake City",
    "x": 229,
    "y": 235,
    "owner": "Chloe",
    "miles": {
      "Asha": 505,
      "Ben": 1257,
      "Chloe": 1580,
      "Dev": 586
    }
  }
];
