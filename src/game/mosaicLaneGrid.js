export const laneWidth = 23;
export const laneTile = (x,y) => y * laneWidth + x;
export const laneX = at => at % laneWidth, laneY = at => Math.floor(at / laneWidth);
export const laneDelta = {U:-laneWidth,R:1,D:laneWidth,L:-1};
