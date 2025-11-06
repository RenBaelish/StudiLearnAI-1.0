// tailwind.config.ts

import { type Config } from "tailwindcss";

import defaultTheme from "tailwindcss/defaultTheme"; // Mungkin perlu diimpor jika belum ada



const config = {

  // ...

  theme: {

    // ...

    extend: {

      fontFamily: {

        // BARIS INI WAJIB: Mengarahkan font-sans ke variabel CSS yang diatur oleh Geist

        sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],

      },

      // ...

    },

  },

  // ...

} satisfies Config;



export default config;
