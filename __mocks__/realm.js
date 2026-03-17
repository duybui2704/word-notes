const Realm = {
  BSON: { ObjectId: function ObjectId() { return { toHexString: () => 'mock-id' }; } },
  Object: class {},
};
module.exports = Realm;
module.exports.default = Realm;
