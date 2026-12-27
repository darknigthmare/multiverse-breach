import { charts01 } from './charts01.js';
import { charts02 } from './charts02.js';
import { charts03 } from './charts03.js';
import { charts04 } from './charts04.js';
import { charts05 } from './charts05.js';

// The six coordinates are the three entrances on the 23-by-23 grid.
// Seven bank heights, each spanning three columns, shape the water.
// The last three digits are the chime order inside the first house.
export const laneCharts={
  ...charts01,
  ...charts02,
  ...charts03,
  ...charts04,
  ...charts05
};
