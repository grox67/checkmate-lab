export function buildPractice(review){return review.filter(x=>['inaccuracy','mistake','blunder'].includes(x.classification)).map(x=>({fen:x.before,played:x.san,best:x.best,moveNumber:x.moveNumber}))}
