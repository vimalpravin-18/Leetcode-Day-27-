var reorderedPowerOf2 = function(n) {
    // Helper: return sorted string of digits
    const sortDigits = num => num.toString().split('').sort().join('');
    
    const target = sortDigits(n);
    
    // Check all powers of 2 up to 1e9
    for (let i = 1; i <= 1e9; i <<= 1) {
        if (sortDigits(i) === target) return true;
    }
    return false;
};
