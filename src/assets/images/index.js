// Real image files, imported normally so Vite fingerprints and optimizes them.
// Each entry: responsive widths, intrinsic size and a tiny blurred placeholder.
// Regenerate with scripts/optimize-images.cjs.

import hero480 from './hero-480.webp';
import hero800 from './hero-800.webp';
import hero1280 from './hero-1280.webp';
import writing480 from './writing-480.webp';
import writing800 from './writing-800.webp';
import writing1152 from './writing-1152.webp';
import meal480 from './meal-480.webp';
import meal800 from './meal-800.webp';
import meal1152 from './meal-1152.webp';
import quran480 from './quran-480.webp';
import quran800 from './quran-800.webp';
import quran864 from './quran-864.webp';
import football480 from './football-480.webp';
import football800 from './football-800.webp';
import football1280 from './football-1280.webp';
import hands480 from './hands-480.webp';
import hands800 from './hands-800.webp';
import hands864 from './hands-864.webp';
import dorm480 from './dorm-480.webp';
import dorm800 from './dorm-800.webp';
import dorm1152 from './dorm-1152.webp';
import shoes480 from './shoes-480.webp';
import shoes800 from './shoes-800.webp';
import shoes864 from './shoes-864.webp';

export const images = {
  hero: {
    width: 1280,
    height: 720,
    srcSet: [[hero480, 480], [hero800, 800], [hero1280, 1280]],
    placeholder:
      'data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAACwBACdASoYAA4APu1iqU2ppaOiMAgBMB2JagCdMoRwACfrnoUVDenccGWS/iowAP7nnotASHlA2Gu+/tj24rRcmtTjriTNr/zbeQSDs99expJeBLlmc1v99GbVA1/jF5nbP463H8Nm/BCj193qY+zKUU2IgWPuNxaw94+3twfV5vPQsAA=',
  },
  writing: {
    width: 1152,
    height: 864,
    srcSet: [[writing480, 480], [writing800, 800], [writing1152, 1152]],
    placeholder:
      'data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAADQBACdASoYABIAPu1qrFEppaQiqAqpMB2JQBUesZeLYQZrFCEFCOM1pcHjKxA4AAD+yWUCv7HwDvbq6i6vOtCBjhjsMKvhwFK/0vyz5CIXLamRmJFU2EOAgRyV6CsoQ3dbq5UH2c8PBNcLUQdsn9roQUS7524oggH+0oFoWCJhyRYmiQbXVsTL4mIYoQLwgcjpKs9F/hXnLmRnn/iH0kkfpjvNX4lUqKilB/ROw0bmbN3X4LD2bpuRtfAAAA==',
  },
  meal: {
    width: 1152,
    height: 864,
    srcSet: [[meal480, 480], [meal800, 800], [meal1152, 1152]],
    placeholder:
      'data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAABwBQCdASoYABIAPu1srFEppaQiqAqpMB2JQBYj8HbrA4b5bUOC12/G/nX1rA25Fx1iAvAAAP7mBwKrmzXQ2NqguPXel9TS3WU/8jUr6k5pvlFFlsCcOmC1Ds+aRLLmrc8iooCEQ+YyJh7hwWltl4QdzhSIff3QAfw/gM07vIrgakv9XD44ubr2gVT/LtOzQvvJdapFVHAEucmdK83Ilro2rC2GHNaFBGOqpd6o2arkthiAf8BDguTw8cYAAA==',
  },
  quran: {
    width: 864,
    height: 1152,
    srcSet: [[quran480, 480], [quran800, 800], [quran864, 864]],
    placeholder:
      'data:image/webp;base64,UklGRhYBAABXRUJQVlA4IAoBAACQBgCdASoYACAAPu1iqE2ppaOiMAgBMB2JQBdnKA6v9S2XLzqfUN8Fp4O3RhFfJtRnwWG7Zwn8X5epBX4AAP6tKomPBej38Sa+Th8g2qogcUOgqVi7TrjUYje5ffI7/qpEGJtBnL44dLlYE7oSVkIa4GHy/ARNAn1BcTZmga0/L+pAhsY1LZnCeXv2Ea4isGH4r8R7FBsx0KNf79RHrmGLdVDAvnQU8T7HFwMdOpxIBVfKPw8RJVWheEPYI2bxf8dLHfNGtniDgU7dxMQDw5yDedS9GMDwTLkbsZUnNzRPYxP48onYny4rnyGoTActvT3JPmXdNqfQEJx6VGoqeeHsUB8L901W7AAAAA==',
  },
  football: {
    width: 1280,
    height: 720,
    srcSet: [[football480, 480], [football800, 800], [football1280, 1280]],
    placeholder:
      'data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAADwAwCdASoYAA4APu1iqk4ppaQiMAgBMB2JbACdMoACTPr3RRyfLABgAP54slRYG/2YqT0BbPaP0vR1gB34zPvqIaIhzT9H9KCt1w3DDpynv4OQbyW7xOsQb+J9dfaRm5gMawNi5k0/4H1j/nnSlk9QXpme484LDEAAAA==',
  },
  hands: {
    width: 864,
    height: 1152,
    srcSet: [[hands480, 480], [hands800, 800], [hands864, 864]],
    placeholder:
      'data:image/webp;base64,UklGRvAAAABXRUJQVlA4IOQAAADwBQCdASoYACAAPulep02pJSOiN/VYASAdCWIAnQWoAIuy9eI3eVe4zN2sznQZjoZXjQAUALmr9AD0IVEY6tONkCMI8vvaqRpi0NEwt65gFDYTFxJTqQ1nYUr4+LWYGV7nN3uvLJ52yxoF2lmuIzbblZZ9s8ZbNZ/G5dcsN1VmKt0dkCKRWewKXN2exzUjQ5ofBtLiayTVrteT4Jiy+JHdYnO2dFz5Wf/yxMI1irLhUfOdGbNyUMXOkxbus+KnXTiE6suNIbxlWhQUURSSaFqGvRI9jaeDvsJ6HL8g+lSHP6GgAAA=',
  },
  dorm: {
    width: 1152,
    height: 864,
    srcSet: [[dorm480, 480], [dorm800, 800], [dorm1152, 1152]],
    placeholder:
      'data:image/webp;base64,UklGRrIAAABXRUJQVlA4IKYAAAAQBQCdASoYABIAPu1irVAppSQisBgIATAdiWMArAALA+4Z1AdIabfShb2b4tOql/roANV+fneBNXLpYPYEBE92hMD/RnkYFWpn03tdfWk6AG9y0SQdj0qy7V1zW++4r2H4KYn5fWvgZK8enzZv+N9YVKOXak/4/gGXPLQRAfky/9fKmJsx3Su+qQ0OsCj4ZjJijhe61PMcvR72mW0PC1izkmLNAAAA',
  },
  shoes: {
    width: 864,
    height: 1152,
    srcSet: [[shoes480, 480], [shoes800, 800], [shoes864, 864]],
    placeholder:
      'data:image/webp;base64,UklGRv4AAABXRUJQVlA4IPIAAAAQBgCdASoYACAAPu1irFAppSQisBgIATAdiWQAsRugSvHzSVh+jNs6kY3dihUeCACMXrV51QjjLxAA5MHthuPVrvazcRtGOw4s0x4VEoEssbqKi2VhTCB++c2imgQtphvK03D3/Bl84zxboAj4R0zzz0Xj+6BhuYnhfWKHCv21RLh0+jjupvFFHZlDrnfadijqg/aIboGqqbZUvNxqRaDiM+VqnVqOIJvdq2pipzttLYmj8IjAsRnOpA/fX2Lz56Et6p4mCN/TR25NoQntQBx5KRp00f7H8NQb4/zfXYWEMox2Zehn+0ABR1dosGy0IiwAAA==',
  },
};
