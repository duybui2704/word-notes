import Realm from 'realm';

/**
 * Công việc theo ngày - lưu trong Realm
 */
export class WorkTask extends Realm.Object<WorkTask> {
  _id!: Realm.BSON.ObjectId;
  day!: string; // YYYY-MM-DD
  title!: string;
  completed!: boolean;

  static schema: Realm.ObjectSchema = {
    name: 'WorkTask',
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      day: 'string',
      title: 'string',
      completed: { type: 'bool', default: false },
    },
  };
}
