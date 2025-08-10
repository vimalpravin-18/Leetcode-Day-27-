var solveNQueens = function(n) {
    const res = [];
    const board = Array.from({ length: n }, () => '.'.repeat(n));
    const cols = new Set();
    const diag1 = new Set(); // r - c
    const diag2 = new Set(); // r + c

    function backtrack(r) {
        if (r === n) {
            res.push([...board]);
            return;
        }

        for (let c = 0; c < n; c++) {
            if (cols.has(c) || diag1.has(r - c) || diag2.has(r + c)) continue;

            // Place queen
            board[r] = board[r].substring(0, c) + 'Q' + board[r].substring(c + 1);
            cols.add(c);
            diag1.add(r - c);
            diag2.add(r + c);

            backtrack(r + 1);

            // Remove queen (backtrack)
            board[r] = board[r].substring(0, c) + '.' + board[r].substring(c + 1);
            cols.delete(c);
            diag1.delete(r - c);
            diag2.delete(r + c);
        }
    }

    backtrack(0);
    return res;
};
