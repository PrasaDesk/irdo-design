import next from "eslint-config-next";

const config = [...next, { ignores: ["out/**", ".next/**", "design/**"] }];

export default config;
