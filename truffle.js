module.exports = {
  // See <http://truffleframework.com/docs/advanced/configuration>
  // for more about customizing your Truffle configuration!
  networks: {
    development: {
      host: "127.0.0.1",
      port: 9545,
      // provider
      network_id: "*" // Match any network id
    }
  },
  // compilers:{},
  // contracts_build_directory:///
}
