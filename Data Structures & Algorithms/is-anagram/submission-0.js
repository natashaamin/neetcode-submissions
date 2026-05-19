class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        // create map
        const sMap = new Map();
        const tMap = new Map();

        // check length, if not the same return false
        if(s.length != t.length) {
            return false
        }

        for(let i = 0; i<s.length; i++) {
            // s
            if(sMap.has(s[i])) {
                let sValue = sMap.get(s[i])
                sMap.set(s[i], sValue+1)
            } else {
                sMap.set(s[i], 1)
            }

            // t
            if(tMap.has(t[i])) {
                let tValue = tMap.get(t[i])
                tMap.set(t[i], tValue+1)
            } else {
                tMap.set(t[i], 1)
            }
        }

        // now we have the map, check the size of the map
        if(sMap.size != tMap.size) {
            return false
        } else {
            // compare sMap and tMap
            for(const [k,v] of sMap) {
                if(tMap.get(k) !== v) {
                    return false
                }
            }

            return true
        }

     
    }
}
