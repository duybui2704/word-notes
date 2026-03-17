import Realm from 'realm';

/**
 * Model ghi chú đơn giản cho Realm
 */
export class Note extends Realm.Object<Note> {
  _id!: Realm.BSON.ObjectId;
  title!: string;
  content!: string;
  createdAt!: Date;

  static schema: Realm.ObjectSchema = {
    name: 'Note',
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      title: 'string',
      content: 'string',
      createdAt: 'date',
    },
  };
}
