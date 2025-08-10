var findSubstring = function(s, words) {
    if (!s || !words || words.length === 0) return [];
    
    const wordLen = words[0].length;
    const totalLen = wordLen * words.length;
    const wordCount = new Map();
    const result = [];

    // Build frequency map of words
    for (const w of words) {
        wordCount.set(w, (wordCount.get(w) || 0) + 1);
    }

    // Loop over each offset within word length
    for (let i = 0; i < wordLen; i++) {
        let left = i, count = 0;
        const seen = new Map();

        // Move right pointer in word-sized steps
        for (let right = i; right + wordLen <= s.length; right += wordLen) {
            const word = s.substring(right, right + wordLen);

            if (wordCount.has(word)) {
                seen.set(word, (seen.get(word) || 0) + 1);
                count++;

                // If too many occurrences of a word, shrink window
                while (seen.get(word) > wordCount.get(word)) {
                    const leftWord = s.substring(left, left + wordLen);
                    seen.set(leftWord, seen.get(leftWord) - 1);
                    left += wordLen;
                    count--;
                }

                // If we have matched all words
                if (count === words.length) {
                    result.push(left);
                }
            } else {
                // Reset if the word not in list
                seen.clear();
                count = 0;
                left = right + wordLen;
            }
        }
    }
    return result;
};
