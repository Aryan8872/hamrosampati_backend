module.exports = {
  apps: [
    {
      name: "myapp",
      script: "src/app.js",
      instances: 1, // Runs one process per CPU core
      exec_mode: "fork",
      env_production: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
    // {
    //   name:'email-worker',
    //   script:'src/worker.js',
    //   instances:1,
    //   exec_mode:"fork",
    //   env_production:{
    //     NODE_ENV:"production",
    //     PORT:3000,
    //   }
    // }
  ],

};
