const React = require('react');
module.exports = {
  RealmProvider: ({ children }) => React.Children.only(children),
  useRealm: () => null,
  useQuery: () => [],
};