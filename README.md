# Posts API

Standalone reconstruction (original course starter unavailable).

Run `npm install` and `npm start`. Use `x-user-id` to set identity. Seed posts 1 (fresh, author 1), 2 (expired, author 2), and 3 (locked). Data is in memory. Guards implement the assignment's exact error messages. The comment workflow is ordered but not transactional; the vote guard alone does not guarantee concurrent uniqueness.
