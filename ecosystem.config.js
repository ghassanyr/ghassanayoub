// PM2 runs the production build. See "Deploy" in README.md.
module.exports = {
  apps: [
    {
      name: "ghassanayoub",
      cwd: __dirname,
      script: "node_modules/next/dist/bin/next",
      // Loopback only: nginx is the public face.
      args: "start -p 3100 -H 127.0.0.1",
      env: { NODE_ENV: "production", NEXT_TELEMETRY_DISABLED: "1" },
      max_memory_restart: "400M",
    },
  ],
};
