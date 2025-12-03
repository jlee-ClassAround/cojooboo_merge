
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model customer
 * This model or at least one of its fields has comments in the database, and requires an additional setup for migrations: Read more: https://pris.ly/d/database-comments
 */
export type customer = $Result.DefaultSelection<Prisma.$customerPayload>
/**
 * Model customer_permission
 * This model or at least one of its fields has comments in the database, and requires an additional setup for migrations: Read more: https://pris.ly/d/database-comments
 */
export type customer_permission = $Result.DefaultSelection<Prisma.$customer_permissionPayload>
/**
 * Model customer_resource_permission
 * This model or at least one of its fields has comments in the database, and requires an additional setup for migrations: Read more: https://pris.ly/d/database-comments
 */
export type customer_resource_permission = $Result.DefaultSelection<Prisma.$customer_resource_permissionPayload>
/**
 * Model franchise
 * This model or at least one of its fields has comments in the database, and requires an additional setup for migrations: Read more: https://pris.ly/d/database-comments
 */
export type franchise = $Result.DefaultSelection<Prisma.$franchisePayload>
/**
 * Model lecture
 * This model or at least one of its fields has comments in the database, and requires an additional setup for migrations: Read more: https://pris.ly/d/database-comments
 */
export type lecture = $Result.DefaultSelection<Prisma.$lecturePayload>
/**
 * Model medium
 * This model or at least one of its fields has comments in the database, and requires an additional setup for migrations: Read more: https://pris.ly/d/database-comments
 */
export type medium = $Result.DefaultSelection<Prisma.$mediumPayload>
/**
 * Model member
 * This model or at least one of its fields has comments in the database, and requires an additional setup for migrations: Read more: https://pris.ly/d/database-comments
 */
export type member = $Result.DefaultSelection<Prisma.$memberPayload>
/**
 * Model merchant
 * This model or at least one of its fields has comments in the database, and requires an additional setup for migrations: Read more: https://pris.ly/d/database-comments
 */
export type merchant = $Result.DefaultSelection<Prisma.$merchantPayload>
/**
 * Model teacher
 * This model or at least one of its fields has comments in the database, and requires an additional setup for migrations: Read more: https://pris.ly/d/database-comments
 */
export type teacher = $Result.DefaultSelection<Prisma.$teacherPayload>
/**
 * Model tracking
 * This model or at least one of its fields has comments in the database, and requires an additional setup for migrations: Read more: https://pris.ly/d/database-comments
 */
export type tracking = $Result.DefaultSelection<Prisma.$trackingPayload>
/**
 * Model tracking_history
 * This model or at least one of its fields has comments in the database, and requires an additional setup for migrations: Read more: https://pris.ly/d/database-comments
 */
export type tracking_history = $Result.DefaultSelection<Prisma.$tracking_historyPayload>
/**
 * Model upload_file
 * This model or at least one of its fields has comments in the database, and requires an additional setup for migrations: Read more: https://pris.ly/d/database-comments
 */
export type upload_file = $Result.DefaultSelection<Prisma.$upload_filePayload>

/**
 * Enums
 */
export namespace $Enums {
  export const customer_resource_permission_resource_type: {
  LECTURE: 'LECTURE',
  MEDIUM: 'MEDIUM',
  MERCHANT: 'MERCHANT'
};

export type customer_resource_permission_resource_type = (typeof customer_resource_permission_resource_type)[keyof typeof customer_resource_permission_resource_type]

}

export type customer_resource_permission_resource_type = $Enums.customer_resource_permission_resource_type

export const customer_resource_permission_resource_type: typeof $Enums.customer_resource_permission_resource_type

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Customers
 * const customers = await prisma.customer.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Customers
   * const customers = await prisma.customer.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.customer`: Exposes CRUD operations for the **customer** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Customers
    * const customers = await prisma.customer.findMany()
    * ```
    */
  get customer(): Prisma.customerDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.customer_permission`: Exposes CRUD operations for the **customer_permission** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Customer_permissions
    * const customer_permissions = await prisma.customer_permission.findMany()
    * ```
    */
  get customer_permission(): Prisma.customer_permissionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.customer_resource_permission`: Exposes CRUD operations for the **customer_resource_permission** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Customer_resource_permissions
    * const customer_resource_permissions = await prisma.customer_resource_permission.findMany()
    * ```
    */
  get customer_resource_permission(): Prisma.customer_resource_permissionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.franchise`: Exposes CRUD operations for the **franchise** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Franchises
    * const franchises = await prisma.franchise.findMany()
    * ```
    */
  get franchise(): Prisma.franchiseDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.lecture`: Exposes CRUD operations for the **lecture** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Lectures
    * const lectures = await prisma.lecture.findMany()
    * ```
    */
  get lecture(): Prisma.lectureDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.medium`: Exposes CRUD operations for the **medium** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Mediums
    * const mediums = await prisma.medium.findMany()
    * ```
    */
  get medium(): Prisma.mediumDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.member`: Exposes CRUD operations for the **member** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Members
    * const members = await prisma.member.findMany()
    * ```
    */
  get member(): Prisma.memberDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.merchant`: Exposes CRUD operations for the **merchant** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Merchants
    * const merchants = await prisma.merchant.findMany()
    * ```
    */
  get merchant(): Prisma.merchantDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.teacher`: Exposes CRUD operations for the **teacher** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Teachers
    * const teachers = await prisma.teacher.findMany()
    * ```
    */
  get teacher(): Prisma.teacherDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.tracking`: Exposes CRUD operations for the **tracking** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Trackings
    * const trackings = await prisma.tracking.findMany()
    * ```
    */
  get tracking(): Prisma.trackingDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.tracking_history`: Exposes CRUD operations for the **tracking_history** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Tracking_histories
    * const tracking_histories = await prisma.tracking_history.findMany()
    * ```
    */
  get tracking_history(): Prisma.tracking_historyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.upload_file`: Exposes CRUD operations for the **upload_file** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Upload_files
    * const upload_files = await prisma.upload_file.findMany()
    * ```
    */
  get upload_file(): Prisma.upload_fileDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.0
   * Query Engine version: 2ba551f319ab1df4bc874a89965d8b3641056773
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    customer: 'customer',
    customer_permission: 'customer_permission',
    customer_resource_permission: 'customer_resource_permission',
    franchise: 'franchise',
    lecture: 'lecture',
    medium: 'medium',
    member: 'member',
    merchant: 'merchant',
    teacher: 'teacher',
    tracking: 'tracking',
    tracking_history: 'tracking_history',
    upload_file: 'upload_file'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "customer" | "customer_permission" | "customer_resource_permission" | "franchise" | "lecture" | "medium" | "member" | "merchant" | "teacher" | "tracking" | "tracking_history" | "upload_file"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      customer: {
        payload: Prisma.$customerPayload<ExtArgs>
        fields: Prisma.customerFieldRefs
        operations: {
          findUnique: {
            args: Prisma.customerFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.customerFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload>
          }
          findFirst: {
            args: Prisma.customerFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.customerFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload>
          }
          findMany: {
            args: Prisma.customerFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload>[]
          }
          create: {
            args: Prisma.customerCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload>
          }
          createMany: {
            args: Prisma.customerCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.customerDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload>
          }
          update: {
            args: Prisma.customerUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload>
          }
          deleteMany: {
            args: Prisma.customerDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.customerUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.customerUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload>
          }
          aggregate: {
            args: Prisma.CustomerAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCustomer>
          }
          groupBy: {
            args: Prisma.customerGroupByArgs<ExtArgs>
            result: $Utils.Optional<CustomerGroupByOutputType>[]
          }
          count: {
            args: Prisma.customerCountArgs<ExtArgs>
            result: $Utils.Optional<CustomerCountAggregateOutputType> | number
          }
        }
      }
      customer_permission: {
        payload: Prisma.$customer_permissionPayload<ExtArgs>
        fields: Prisma.customer_permissionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.customer_permissionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_permissionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.customer_permissionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_permissionPayload>
          }
          findFirst: {
            args: Prisma.customer_permissionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_permissionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.customer_permissionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_permissionPayload>
          }
          findMany: {
            args: Prisma.customer_permissionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_permissionPayload>[]
          }
          create: {
            args: Prisma.customer_permissionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_permissionPayload>
          }
          createMany: {
            args: Prisma.customer_permissionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.customer_permissionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_permissionPayload>
          }
          update: {
            args: Prisma.customer_permissionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_permissionPayload>
          }
          deleteMany: {
            args: Prisma.customer_permissionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.customer_permissionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.customer_permissionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_permissionPayload>
          }
          aggregate: {
            args: Prisma.Customer_permissionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCustomer_permission>
          }
          groupBy: {
            args: Prisma.customer_permissionGroupByArgs<ExtArgs>
            result: $Utils.Optional<Customer_permissionGroupByOutputType>[]
          }
          count: {
            args: Prisma.customer_permissionCountArgs<ExtArgs>
            result: $Utils.Optional<Customer_permissionCountAggregateOutputType> | number
          }
        }
      }
      customer_resource_permission: {
        payload: Prisma.$customer_resource_permissionPayload<ExtArgs>
        fields: Prisma.customer_resource_permissionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.customer_resource_permissionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_resource_permissionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.customer_resource_permissionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_resource_permissionPayload>
          }
          findFirst: {
            args: Prisma.customer_resource_permissionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_resource_permissionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.customer_resource_permissionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_resource_permissionPayload>
          }
          findMany: {
            args: Prisma.customer_resource_permissionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_resource_permissionPayload>[]
          }
          create: {
            args: Prisma.customer_resource_permissionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_resource_permissionPayload>
          }
          createMany: {
            args: Prisma.customer_resource_permissionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.customer_resource_permissionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_resource_permissionPayload>
          }
          update: {
            args: Prisma.customer_resource_permissionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_resource_permissionPayload>
          }
          deleteMany: {
            args: Prisma.customer_resource_permissionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.customer_resource_permissionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.customer_resource_permissionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customer_resource_permissionPayload>
          }
          aggregate: {
            args: Prisma.Customer_resource_permissionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCustomer_resource_permission>
          }
          groupBy: {
            args: Prisma.customer_resource_permissionGroupByArgs<ExtArgs>
            result: $Utils.Optional<Customer_resource_permissionGroupByOutputType>[]
          }
          count: {
            args: Prisma.customer_resource_permissionCountArgs<ExtArgs>
            result: $Utils.Optional<Customer_resource_permissionCountAggregateOutputType> | number
          }
        }
      }
      franchise: {
        payload: Prisma.$franchisePayload<ExtArgs>
        fields: Prisma.franchiseFieldRefs
        operations: {
          findUnique: {
            args: Prisma.franchiseFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$franchisePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.franchiseFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$franchisePayload>
          }
          findFirst: {
            args: Prisma.franchiseFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$franchisePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.franchiseFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$franchisePayload>
          }
          findMany: {
            args: Prisma.franchiseFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$franchisePayload>[]
          }
          create: {
            args: Prisma.franchiseCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$franchisePayload>
          }
          createMany: {
            args: Prisma.franchiseCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.franchiseDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$franchisePayload>
          }
          update: {
            args: Prisma.franchiseUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$franchisePayload>
          }
          deleteMany: {
            args: Prisma.franchiseDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.franchiseUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.franchiseUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$franchisePayload>
          }
          aggregate: {
            args: Prisma.FranchiseAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFranchise>
          }
          groupBy: {
            args: Prisma.franchiseGroupByArgs<ExtArgs>
            result: $Utils.Optional<FranchiseGroupByOutputType>[]
          }
          count: {
            args: Prisma.franchiseCountArgs<ExtArgs>
            result: $Utils.Optional<FranchiseCountAggregateOutputType> | number
          }
        }
      }
      lecture: {
        payload: Prisma.$lecturePayload<ExtArgs>
        fields: Prisma.lectureFieldRefs
        operations: {
          findUnique: {
            args: Prisma.lectureFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$lecturePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.lectureFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$lecturePayload>
          }
          findFirst: {
            args: Prisma.lectureFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$lecturePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.lectureFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$lecturePayload>
          }
          findMany: {
            args: Prisma.lectureFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$lecturePayload>[]
          }
          create: {
            args: Prisma.lectureCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$lecturePayload>
          }
          createMany: {
            args: Prisma.lectureCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.lectureDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$lecturePayload>
          }
          update: {
            args: Prisma.lectureUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$lecturePayload>
          }
          deleteMany: {
            args: Prisma.lectureDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.lectureUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.lectureUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$lecturePayload>
          }
          aggregate: {
            args: Prisma.LectureAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLecture>
          }
          groupBy: {
            args: Prisma.lectureGroupByArgs<ExtArgs>
            result: $Utils.Optional<LectureGroupByOutputType>[]
          }
          count: {
            args: Prisma.lectureCountArgs<ExtArgs>
            result: $Utils.Optional<LectureCountAggregateOutputType> | number
          }
        }
      }
      medium: {
        payload: Prisma.$mediumPayload<ExtArgs>
        fields: Prisma.mediumFieldRefs
        operations: {
          findUnique: {
            args: Prisma.mediumFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$mediumPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.mediumFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$mediumPayload>
          }
          findFirst: {
            args: Prisma.mediumFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$mediumPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.mediumFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$mediumPayload>
          }
          findMany: {
            args: Prisma.mediumFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$mediumPayload>[]
          }
          create: {
            args: Prisma.mediumCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$mediumPayload>
          }
          createMany: {
            args: Prisma.mediumCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.mediumDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$mediumPayload>
          }
          update: {
            args: Prisma.mediumUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$mediumPayload>
          }
          deleteMany: {
            args: Prisma.mediumDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.mediumUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.mediumUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$mediumPayload>
          }
          aggregate: {
            args: Prisma.MediumAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMedium>
          }
          groupBy: {
            args: Prisma.mediumGroupByArgs<ExtArgs>
            result: $Utils.Optional<MediumGroupByOutputType>[]
          }
          count: {
            args: Prisma.mediumCountArgs<ExtArgs>
            result: $Utils.Optional<MediumCountAggregateOutputType> | number
          }
        }
      }
      member: {
        payload: Prisma.$memberPayload<ExtArgs>
        fields: Prisma.memberFieldRefs
        operations: {
          findUnique: {
            args: Prisma.memberFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$memberPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.memberFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$memberPayload>
          }
          findFirst: {
            args: Prisma.memberFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$memberPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.memberFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$memberPayload>
          }
          findMany: {
            args: Prisma.memberFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$memberPayload>[]
          }
          create: {
            args: Prisma.memberCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$memberPayload>
          }
          createMany: {
            args: Prisma.memberCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.memberDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$memberPayload>
          }
          update: {
            args: Prisma.memberUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$memberPayload>
          }
          deleteMany: {
            args: Prisma.memberDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.memberUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.memberUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$memberPayload>
          }
          aggregate: {
            args: Prisma.MemberAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMember>
          }
          groupBy: {
            args: Prisma.memberGroupByArgs<ExtArgs>
            result: $Utils.Optional<MemberGroupByOutputType>[]
          }
          count: {
            args: Prisma.memberCountArgs<ExtArgs>
            result: $Utils.Optional<MemberCountAggregateOutputType> | number
          }
        }
      }
      merchant: {
        payload: Prisma.$merchantPayload<ExtArgs>
        fields: Prisma.merchantFieldRefs
        operations: {
          findUnique: {
            args: Prisma.merchantFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$merchantPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.merchantFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$merchantPayload>
          }
          findFirst: {
            args: Prisma.merchantFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$merchantPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.merchantFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$merchantPayload>
          }
          findMany: {
            args: Prisma.merchantFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$merchantPayload>[]
          }
          create: {
            args: Prisma.merchantCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$merchantPayload>
          }
          createMany: {
            args: Prisma.merchantCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.merchantDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$merchantPayload>
          }
          update: {
            args: Prisma.merchantUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$merchantPayload>
          }
          deleteMany: {
            args: Prisma.merchantDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.merchantUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.merchantUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$merchantPayload>
          }
          aggregate: {
            args: Prisma.MerchantAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMerchant>
          }
          groupBy: {
            args: Prisma.merchantGroupByArgs<ExtArgs>
            result: $Utils.Optional<MerchantGroupByOutputType>[]
          }
          count: {
            args: Prisma.merchantCountArgs<ExtArgs>
            result: $Utils.Optional<MerchantCountAggregateOutputType> | number
          }
        }
      }
      teacher: {
        payload: Prisma.$teacherPayload<ExtArgs>
        fields: Prisma.teacherFieldRefs
        operations: {
          findUnique: {
            args: Prisma.teacherFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$teacherPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.teacherFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$teacherPayload>
          }
          findFirst: {
            args: Prisma.teacherFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$teacherPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.teacherFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$teacherPayload>
          }
          findMany: {
            args: Prisma.teacherFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$teacherPayload>[]
          }
          create: {
            args: Prisma.teacherCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$teacherPayload>
          }
          createMany: {
            args: Prisma.teacherCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.teacherDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$teacherPayload>
          }
          update: {
            args: Prisma.teacherUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$teacherPayload>
          }
          deleteMany: {
            args: Prisma.teacherDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.teacherUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.teacherUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$teacherPayload>
          }
          aggregate: {
            args: Prisma.TeacherAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTeacher>
          }
          groupBy: {
            args: Prisma.teacherGroupByArgs<ExtArgs>
            result: $Utils.Optional<TeacherGroupByOutputType>[]
          }
          count: {
            args: Prisma.teacherCountArgs<ExtArgs>
            result: $Utils.Optional<TeacherCountAggregateOutputType> | number
          }
        }
      }
      tracking: {
        payload: Prisma.$trackingPayload<ExtArgs>
        fields: Prisma.trackingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.trackingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trackingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.trackingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trackingPayload>
          }
          findFirst: {
            args: Prisma.trackingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trackingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.trackingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trackingPayload>
          }
          findMany: {
            args: Prisma.trackingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trackingPayload>[]
          }
          create: {
            args: Prisma.trackingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trackingPayload>
          }
          createMany: {
            args: Prisma.trackingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.trackingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trackingPayload>
          }
          update: {
            args: Prisma.trackingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trackingPayload>
          }
          deleteMany: {
            args: Prisma.trackingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.trackingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.trackingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trackingPayload>
          }
          aggregate: {
            args: Prisma.TrackingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTracking>
          }
          groupBy: {
            args: Prisma.trackingGroupByArgs<ExtArgs>
            result: $Utils.Optional<TrackingGroupByOutputType>[]
          }
          count: {
            args: Prisma.trackingCountArgs<ExtArgs>
            result: $Utils.Optional<TrackingCountAggregateOutputType> | number
          }
        }
      }
      tracking_history: {
        payload: Prisma.$tracking_historyPayload<ExtArgs>
        fields: Prisma.tracking_historyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.tracking_historyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tracking_historyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.tracking_historyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tracking_historyPayload>
          }
          findFirst: {
            args: Prisma.tracking_historyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tracking_historyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.tracking_historyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tracking_historyPayload>
          }
          findMany: {
            args: Prisma.tracking_historyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tracking_historyPayload>[]
          }
          create: {
            args: Prisma.tracking_historyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tracking_historyPayload>
          }
          createMany: {
            args: Prisma.tracking_historyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.tracking_historyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tracking_historyPayload>
          }
          update: {
            args: Prisma.tracking_historyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tracking_historyPayload>
          }
          deleteMany: {
            args: Prisma.tracking_historyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.tracking_historyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.tracking_historyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tracking_historyPayload>
          }
          aggregate: {
            args: Prisma.Tracking_historyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTracking_history>
          }
          groupBy: {
            args: Prisma.tracking_historyGroupByArgs<ExtArgs>
            result: $Utils.Optional<Tracking_historyGroupByOutputType>[]
          }
          count: {
            args: Prisma.tracking_historyCountArgs<ExtArgs>
            result: $Utils.Optional<Tracking_historyCountAggregateOutputType> | number
          }
        }
      }
      upload_file: {
        payload: Prisma.$upload_filePayload<ExtArgs>
        fields: Prisma.upload_fileFieldRefs
        operations: {
          findUnique: {
            args: Prisma.upload_fileFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$upload_filePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.upload_fileFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$upload_filePayload>
          }
          findFirst: {
            args: Prisma.upload_fileFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$upload_filePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.upload_fileFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$upload_filePayload>
          }
          findMany: {
            args: Prisma.upload_fileFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$upload_filePayload>[]
          }
          create: {
            args: Prisma.upload_fileCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$upload_filePayload>
          }
          createMany: {
            args: Prisma.upload_fileCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.upload_fileDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$upload_filePayload>
          }
          update: {
            args: Prisma.upload_fileUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$upload_filePayload>
          }
          deleteMany: {
            args: Prisma.upload_fileDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.upload_fileUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.upload_fileUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$upload_filePayload>
          }
          aggregate: {
            args: Prisma.Upload_fileAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUpload_file>
          }
          groupBy: {
            args: Prisma.upload_fileGroupByArgs<ExtArgs>
            result: $Utils.Optional<Upload_fileGroupByOutputType>[]
          }
          count: {
            args: Prisma.upload_fileCountArgs<ExtArgs>
            result: $Utils.Optional<Upload_fileCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    customer?: customerOmit
    customer_permission?: customer_permissionOmit
    customer_resource_permission?: customer_resource_permissionOmit
    franchise?: franchiseOmit
    lecture?: lectureOmit
    medium?: mediumOmit
    member?: memberOmit
    merchant?: merchantOmit
    teacher?: teacherOmit
    tracking?: trackingOmit
    tracking_history?: tracking_historyOmit
    upload_file?: upload_fileOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type CustomerCountOutputType
   */

  export type CustomerCountOutputType = {
    customer_permission: number
  }

  export type CustomerCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    customer_permission?: boolean | CustomerCountOutputTypeCountCustomer_permissionArgs
  }

  // Custom InputTypes
  /**
   * CustomerCountOutputType without action
   */
  export type CustomerCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerCountOutputType
     */
    select?: CustomerCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CustomerCountOutputType without action
   */
  export type CustomerCountOutputTypeCountCustomer_permissionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: customer_permissionWhereInput
  }


  /**
   * Count Type Customer_permissionCountOutputType
   */

  export type Customer_permissionCountOutputType = {
    customer_resource_permission: number
  }

  export type Customer_permissionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    customer_resource_permission?: boolean | Customer_permissionCountOutputTypeCountCustomer_resource_permissionArgs
  }

  // Custom InputTypes
  /**
   * Customer_permissionCountOutputType without action
   */
  export type Customer_permissionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer_permissionCountOutputType
     */
    select?: Customer_permissionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Customer_permissionCountOutputType without action
   */
  export type Customer_permissionCountOutputTypeCountCustomer_resource_permissionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: customer_resource_permissionWhereInput
  }


  /**
   * Count Type FranchiseCountOutputType
   */

  export type FranchiseCountOutputType = {
    customer: number
    lecture: number
    medium: number
    member: number
    merchant: number
    teacher: number
    tracking: number
    tracking_history: number
  }

  export type FranchiseCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    customer?: boolean | FranchiseCountOutputTypeCountCustomerArgs
    lecture?: boolean | FranchiseCountOutputTypeCountLectureArgs
    medium?: boolean | FranchiseCountOutputTypeCountMediumArgs
    member?: boolean | FranchiseCountOutputTypeCountMemberArgs
    merchant?: boolean | FranchiseCountOutputTypeCountMerchantArgs
    teacher?: boolean | FranchiseCountOutputTypeCountTeacherArgs
    tracking?: boolean | FranchiseCountOutputTypeCountTrackingArgs
    tracking_history?: boolean | FranchiseCountOutputTypeCountTracking_historyArgs
  }

  // Custom InputTypes
  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseCountOutputType
     */
    select?: FranchiseCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeCountCustomerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: customerWhereInput
  }

  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeCountLectureArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: lectureWhereInput
  }

  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeCountMediumArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: mediumWhereInput
  }

  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeCountMemberArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: memberWhereInput
  }

  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeCountMerchantArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: merchantWhereInput
  }

  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeCountTeacherArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: teacherWhereInput
  }

  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeCountTrackingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: trackingWhereInput
  }

  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeCountTracking_historyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: tracking_historyWhereInput
  }


  /**
   * Count Type LectureCountOutputType
   */

  export type LectureCountOutputType = {
    tracking: number
    tracking_history: number
  }

  export type LectureCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tracking?: boolean | LectureCountOutputTypeCountTrackingArgs
    tracking_history?: boolean | LectureCountOutputTypeCountTracking_historyArgs
  }

  // Custom InputTypes
  /**
   * LectureCountOutputType without action
   */
  export type LectureCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LectureCountOutputType
     */
    select?: LectureCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * LectureCountOutputType without action
   */
  export type LectureCountOutputTypeCountTrackingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: trackingWhereInput
  }

  /**
   * LectureCountOutputType without action
   */
  export type LectureCountOutputTypeCountTracking_historyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: tracking_historyWhereInput
  }


  /**
   * Count Type MediumCountOutputType
   */

  export type MediumCountOutputType = {
    tracking: number
    tracking_history: number
  }

  export type MediumCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tracking?: boolean | MediumCountOutputTypeCountTrackingArgs
    tracking_history?: boolean | MediumCountOutputTypeCountTracking_historyArgs
  }

  // Custom InputTypes
  /**
   * MediumCountOutputType without action
   */
  export type MediumCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediumCountOutputType
     */
    select?: MediumCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MediumCountOutputType without action
   */
  export type MediumCountOutputTypeCountTrackingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: trackingWhereInput
  }

  /**
   * MediumCountOutputType without action
   */
  export type MediumCountOutputTypeCountTracking_historyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: tracking_historyWhereInput
  }


  /**
   * Count Type MemberCountOutputType
   */

  export type MemberCountOutputType = {
    tracking_history: number
  }

  export type MemberCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tracking_history?: boolean | MemberCountOutputTypeCountTracking_historyArgs
  }

  // Custom InputTypes
  /**
   * MemberCountOutputType without action
   */
  export type MemberCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MemberCountOutputType
     */
    select?: MemberCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MemberCountOutputType without action
   */
  export type MemberCountOutputTypeCountTracking_historyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: tracking_historyWhereInput
  }


  /**
   * Count Type MerchantCountOutputType
   */

  export type MerchantCountOutputType = {
    tracking: number
    tracking_history: number
  }

  export type MerchantCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tracking?: boolean | MerchantCountOutputTypeCountTrackingArgs
    tracking_history?: boolean | MerchantCountOutputTypeCountTracking_historyArgs
  }

  // Custom InputTypes
  /**
   * MerchantCountOutputType without action
   */
  export type MerchantCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MerchantCountOutputType
     */
    select?: MerchantCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MerchantCountOutputType without action
   */
  export type MerchantCountOutputTypeCountTrackingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: trackingWhereInput
  }

  /**
   * MerchantCountOutputType without action
   */
  export type MerchantCountOutputTypeCountTracking_historyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: tracking_historyWhereInput
  }


  /**
   * Count Type TeacherCountOutputType
   */

  export type TeacherCountOutputType = {
    lecture: number
  }

  export type TeacherCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lecture?: boolean | TeacherCountOutputTypeCountLectureArgs
  }

  // Custom InputTypes
  /**
   * TeacherCountOutputType without action
   */
  export type TeacherCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherCountOutputType
     */
    select?: TeacherCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TeacherCountOutputType without action
   */
  export type TeacherCountOutputTypeCountLectureArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: lectureWhereInput
  }


  /**
   * Count Type Upload_fileCountOutputType
   */

  export type Upload_fileCountOutputType = {
    franchise: number
  }

  export type Upload_fileCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | Upload_fileCountOutputTypeCountFranchiseArgs
  }

  // Custom InputTypes
  /**
   * Upload_fileCountOutputType without action
   */
  export type Upload_fileCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Upload_fileCountOutputType
     */
    select?: Upload_fileCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Upload_fileCountOutputType without action
   */
  export type Upload_fileCountOutputTypeCountFranchiseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: franchiseWhereInput
  }


  /**
   * Models
   */

  /**
   * Model customer
   */

  export type AggregateCustomer = {
    _count: CustomerCountAggregateOutputType | null
    _min: CustomerMinAggregateOutputType | null
    _max: CustomerMaxAggregateOutputType | null
  }

  export type CustomerMinAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    login_id: string | null
    login_pw: string | null
    name: string | null
    role: string | null
    tel_no: string | null
    franchise_id: string | null
  }

  export type CustomerMaxAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    login_id: string | null
    login_pw: string | null
    name: string | null
    role: string | null
    tel_no: string | null
    franchise_id: string | null
  }

  export type CustomerCountAggregateOutputType = {
    id: number
    created_at: number
    created_by: number
    updated_at: number
    updated_by: number
    login_id: number
    login_pw: number
    name: number
    role: number
    tel_no: number
    franchise_id: number
    _all: number
  }


  export type CustomerMinAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    login_id?: true
    login_pw?: true
    name?: true
    role?: true
    tel_no?: true
    franchise_id?: true
  }

  export type CustomerMaxAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    login_id?: true
    login_pw?: true
    name?: true
    role?: true
    tel_no?: true
    franchise_id?: true
  }

  export type CustomerCountAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    login_id?: true
    login_pw?: true
    name?: true
    role?: true
    tel_no?: true
    franchise_id?: true
    _all?: true
  }

  export type CustomerAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which customer to aggregate.
     */
    where?: customerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of customers to fetch.
     */
    orderBy?: customerOrderByWithRelationInput | customerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: customerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` customers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` customers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned customers
    **/
    _count?: true | CustomerCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CustomerMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CustomerMaxAggregateInputType
  }

  export type GetCustomerAggregateType<T extends CustomerAggregateArgs> = {
        [P in keyof T & keyof AggregateCustomer]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCustomer[P]>
      : GetScalarType<T[P], AggregateCustomer[P]>
  }




  export type customerGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: customerWhereInput
    orderBy?: customerOrderByWithAggregationInput | customerOrderByWithAggregationInput[]
    by: CustomerScalarFieldEnum[] | CustomerScalarFieldEnum
    having?: customerScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CustomerCountAggregateInputType | true
    _min?: CustomerMinAggregateInputType
    _max?: CustomerMaxAggregateInputType
  }

  export type CustomerGroupByOutputType = {
    id: string
    created_at: Date
    created_by: string
    updated_at: Date | null
    updated_by: string | null
    login_id: string
    login_pw: string | null
    name: string | null
    role: string | null
    tel_no: string | null
    franchise_id: string | null
    _count: CustomerCountAggregateOutputType | null
    _min: CustomerMinAggregateOutputType | null
    _max: CustomerMaxAggregateOutputType | null
  }

  type GetCustomerGroupByPayload<T extends customerGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CustomerGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CustomerGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CustomerGroupByOutputType[P]>
            : GetScalarType<T[P], CustomerGroupByOutputType[P]>
        }
      >
    >


  export type customerSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    login_id?: boolean
    login_pw?: boolean
    name?: boolean
    role?: boolean
    tel_no?: boolean
    franchise_id?: boolean
    franchise?: boolean | customer$franchiseArgs<ExtArgs>
    customer_permission?: boolean | customer$customer_permissionArgs<ExtArgs>
    _count?: boolean | CustomerCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["customer"]>



  export type customerSelectScalar = {
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    login_id?: boolean
    login_pw?: boolean
    name?: boolean
    role?: boolean
    tel_no?: boolean
    franchise_id?: boolean
  }

  export type customerOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "created_at" | "created_by" | "updated_at" | "updated_by" | "login_id" | "login_pw" | "name" | "role" | "tel_no" | "franchise_id", ExtArgs["result"]["customer"]>
  export type customerInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | customer$franchiseArgs<ExtArgs>
    customer_permission?: boolean | customer$customer_permissionArgs<ExtArgs>
    _count?: boolean | CustomerCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $customerPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "customer"
    objects: {
      franchise: Prisma.$franchisePayload<ExtArgs> | null
      customer_permission: Prisma.$customer_permissionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      created_at: Date
      created_by: string
      updated_at: Date | null
      updated_by: string | null
      login_id: string
      login_pw: string | null
      name: string | null
      role: string | null
      tel_no: string | null
      franchise_id: string | null
    }, ExtArgs["result"]["customer"]>
    composites: {}
  }

  type customerGetPayload<S extends boolean | null | undefined | customerDefaultArgs> = $Result.GetResult<Prisma.$customerPayload, S>

  type customerCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<customerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CustomerCountAggregateInputType | true
    }

  export interface customerDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['customer'], meta: { name: 'customer' } }
    /**
     * Find zero or one Customer that matches the filter.
     * @param {customerFindUniqueArgs} args - Arguments to find a Customer
     * @example
     * // Get one Customer
     * const customer = await prisma.customer.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends customerFindUniqueArgs>(args: SelectSubset<T, customerFindUniqueArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Customer that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {customerFindUniqueOrThrowArgs} args - Arguments to find a Customer
     * @example
     * // Get one Customer
     * const customer = await prisma.customer.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends customerFindUniqueOrThrowArgs>(args: SelectSubset<T, customerFindUniqueOrThrowArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Customer that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customerFindFirstArgs} args - Arguments to find a Customer
     * @example
     * // Get one Customer
     * const customer = await prisma.customer.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends customerFindFirstArgs>(args?: SelectSubset<T, customerFindFirstArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Customer that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customerFindFirstOrThrowArgs} args - Arguments to find a Customer
     * @example
     * // Get one Customer
     * const customer = await prisma.customer.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends customerFindFirstOrThrowArgs>(args?: SelectSubset<T, customerFindFirstOrThrowArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Customers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Customers
     * const customers = await prisma.customer.findMany()
     * 
     * // Get first 10 Customers
     * const customers = await prisma.customer.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const customerWithIdOnly = await prisma.customer.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends customerFindManyArgs>(args?: SelectSubset<T, customerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Customer.
     * @param {customerCreateArgs} args - Arguments to create a Customer.
     * @example
     * // Create one Customer
     * const Customer = await prisma.customer.create({
     *   data: {
     *     // ... data to create a Customer
     *   }
     * })
     * 
     */
    create<T extends customerCreateArgs>(args: SelectSubset<T, customerCreateArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Customers.
     * @param {customerCreateManyArgs} args - Arguments to create many Customers.
     * @example
     * // Create many Customers
     * const customer = await prisma.customer.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends customerCreateManyArgs>(args?: SelectSubset<T, customerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Customer.
     * @param {customerDeleteArgs} args - Arguments to delete one Customer.
     * @example
     * // Delete one Customer
     * const Customer = await prisma.customer.delete({
     *   where: {
     *     // ... filter to delete one Customer
     *   }
     * })
     * 
     */
    delete<T extends customerDeleteArgs>(args: SelectSubset<T, customerDeleteArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Customer.
     * @param {customerUpdateArgs} args - Arguments to update one Customer.
     * @example
     * // Update one Customer
     * const customer = await prisma.customer.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends customerUpdateArgs>(args: SelectSubset<T, customerUpdateArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Customers.
     * @param {customerDeleteManyArgs} args - Arguments to filter Customers to delete.
     * @example
     * // Delete a few Customers
     * const { count } = await prisma.customer.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends customerDeleteManyArgs>(args?: SelectSubset<T, customerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Customers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Customers
     * const customer = await prisma.customer.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends customerUpdateManyArgs>(args: SelectSubset<T, customerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Customer.
     * @param {customerUpsertArgs} args - Arguments to update or create a Customer.
     * @example
     * // Update or create a Customer
     * const customer = await prisma.customer.upsert({
     *   create: {
     *     // ... data to create a Customer
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Customer we want to update
     *   }
     * })
     */
    upsert<T extends customerUpsertArgs>(args: SelectSubset<T, customerUpsertArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Customers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customerCountArgs} args - Arguments to filter Customers to count.
     * @example
     * // Count the number of Customers
     * const count = await prisma.customer.count({
     *   where: {
     *     // ... the filter for the Customers we want to count
     *   }
     * })
    **/
    count<T extends customerCountArgs>(
      args?: Subset<T, customerCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CustomerCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Customer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CustomerAggregateArgs>(args: Subset<T, CustomerAggregateArgs>): Prisma.PrismaPromise<GetCustomerAggregateType<T>>

    /**
     * Group by Customer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customerGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends customerGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: customerGroupByArgs['orderBy'] }
        : { orderBy?: customerGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, customerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCustomerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the customer model
   */
  readonly fields: customerFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for customer.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__customerClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    franchise<T extends customer$franchiseArgs<ExtArgs> = {}>(args?: Subset<T, customer$franchiseArgs<ExtArgs>>): Prisma__franchiseClient<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    customer_permission<T extends customer$customer_permissionArgs<ExtArgs> = {}>(args?: Subset<T, customer$customer_permissionArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$customer_permissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the customer model
   */
  interface customerFieldRefs {
    readonly id: FieldRef<"customer", 'String'>
    readonly created_at: FieldRef<"customer", 'DateTime'>
    readonly created_by: FieldRef<"customer", 'String'>
    readonly updated_at: FieldRef<"customer", 'DateTime'>
    readonly updated_by: FieldRef<"customer", 'String'>
    readonly login_id: FieldRef<"customer", 'String'>
    readonly login_pw: FieldRef<"customer", 'String'>
    readonly name: FieldRef<"customer", 'String'>
    readonly role: FieldRef<"customer", 'String'>
    readonly tel_no: FieldRef<"customer", 'String'>
    readonly franchise_id: FieldRef<"customer", 'String'>
  }
    

  // Custom InputTypes
  /**
   * customer findUnique
   */
  export type customerFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * Filter, which customer to fetch.
     */
    where: customerWhereUniqueInput
  }

  /**
   * customer findUniqueOrThrow
   */
  export type customerFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * Filter, which customer to fetch.
     */
    where: customerWhereUniqueInput
  }

  /**
   * customer findFirst
   */
  export type customerFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * Filter, which customer to fetch.
     */
    where?: customerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of customers to fetch.
     */
    orderBy?: customerOrderByWithRelationInput | customerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for customers.
     */
    cursor?: customerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` customers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` customers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of customers.
     */
    distinct?: CustomerScalarFieldEnum | CustomerScalarFieldEnum[]
  }

  /**
   * customer findFirstOrThrow
   */
  export type customerFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * Filter, which customer to fetch.
     */
    where?: customerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of customers to fetch.
     */
    orderBy?: customerOrderByWithRelationInput | customerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for customers.
     */
    cursor?: customerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` customers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` customers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of customers.
     */
    distinct?: CustomerScalarFieldEnum | CustomerScalarFieldEnum[]
  }

  /**
   * customer findMany
   */
  export type customerFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * Filter, which customers to fetch.
     */
    where?: customerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of customers to fetch.
     */
    orderBy?: customerOrderByWithRelationInput | customerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing customers.
     */
    cursor?: customerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` customers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` customers.
     */
    skip?: number
    distinct?: CustomerScalarFieldEnum | CustomerScalarFieldEnum[]
  }

  /**
   * customer create
   */
  export type customerCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * The data needed to create a customer.
     */
    data: XOR<customerCreateInput, customerUncheckedCreateInput>
  }

  /**
   * customer createMany
   */
  export type customerCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many customers.
     */
    data: customerCreateManyInput | customerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * customer update
   */
  export type customerUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * The data needed to update a customer.
     */
    data: XOR<customerUpdateInput, customerUncheckedUpdateInput>
    /**
     * Choose, which customer to update.
     */
    where: customerWhereUniqueInput
  }

  /**
   * customer updateMany
   */
  export type customerUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update customers.
     */
    data: XOR<customerUpdateManyMutationInput, customerUncheckedUpdateManyInput>
    /**
     * Filter which customers to update
     */
    where?: customerWhereInput
    /**
     * Limit how many customers to update.
     */
    limit?: number
  }

  /**
   * customer upsert
   */
  export type customerUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * The filter to search for the customer to update in case it exists.
     */
    where: customerWhereUniqueInput
    /**
     * In case the customer found by the `where` argument doesn't exist, create a new customer with this data.
     */
    create: XOR<customerCreateInput, customerUncheckedCreateInput>
    /**
     * In case the customer was found with the provided `where` argument, update it with this data.
     */
    update: XOR<customerUpdateInput, customerUncheckedUpdateInput>
  }

  /**
   * customer delete
   */
  export type customerDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * Filter which customer to delete.
     */
    where: customerWhereUniqueInput
  }

  /**
   * customer deleteMany
   */
  export type customerDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which customers to delete
     */
    where?: customerWhereInput
    /**
     * Limit how many customers to delete.
     */
    limit?: number
  }

  /**
   * customer.franchise
   */
  export type customer$franchiseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    where?: franchiseWhereInput
  }

  /**
   * customer.customer_permission
   */
  export type customer$customer_permissionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_permission
     */
    select?: customer_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_permission
     */
    omit?: customer_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_permissionInclude<ExtArgs> | null
    where?: customer_permissionWhereInput
    orderBy?: customer_permissionOrderByWithRelationInput | customer_permissionOrderByWithRelationInput[]
    cursor?: customer_permissionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Customer_permissionScalarFieldEnum | Customer_permissionScalarFieldEnum[]
  }

  /**
   * customer without action
   */
  export type customerDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
  }


  /**
   * Model customer_permission
   */

  export type AggregateCustomer_permission = {
    _count: Customer_permissionCountAggregateOutputType | null
    _min: Customer_permissionMinAggregateOutputType | null
    _max: Customer_permissionMaxAggregateOutputType | null
  }

  export type Customer_permissionMinAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    customer_id: string | null
  }

  export type Customer_permissionMaxAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    customer_id: string | null
  }

  export type Customer_permissionCountAggregateOutputType = {
    id: number
    created_at: number
    created_by: number
    updated_at: number
    updated_by: number
    customer_id: number
    _all: number
  }


  export type Customer_permissionMinAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    customer_id?: true
  }

  export type Customer_permissionMaxAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    customer_id?: true
  }

  export type Customer_permissionCountAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    customer_id?: true
    _all?: true
  }

  export type Customer_permissionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which customer_permission to aggregate.
     */
    where?: customer_permissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of customer_permissions to fetch.
     */
    orderBy?: customer_permissionOrderByWithRelationInput | customer_permissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: customer_permissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` customer_permissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` customer_permissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned customer_permissions
    **/
    _count?: true | Customer_permissionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Customer_permissionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Customer_permissionMaxAggregateInputType
  }

  export type GetCustomer_permissionAggregateType<T extends Customer_permissionAggregateArgs> = {
        [P in keyof T & keyof AggregateCustomer_permission]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCustomer_permission[P]>
      : GetScalarType<T[P], AggregateCustomer_permission[P]>
  }




  export type customer_permissionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: customer_permissionWhereInput
    orderBy?: customer_permissionOrderByWithAggregationInput | customer_permissionOrderByWithAggregationInput[]
    by: Customer_permissionScalarFieldEnum[] | Customer_permissionScalarFieldEnum
    having?: customer_permissionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Customer_permissionCountAggregateInputType | true
    _min?: Customer_permissionMinAggregateInputType
    _max?: Customer_permissionMaxAggregateInputType
  }

  export type Customer_permissionGroupByOutputType = {
    id: string
    created_at: Date
    created_by: string
    updated_at: Date | null
    updated_by: string | null
    customer_id: string | null
    _count: Customer_permissionCountAggregateOutputType | null
    _min: Customer_permissionMinAggregateOutputType | null
    _max: Customer_permissionMaxAggregateOutputType | null
  }

  type GetCustomer_permissionGroupByPayload<T extends customer_permissionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Customer_permissionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Customer_permissionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Customer_permissionGroupByOutputType[P]>
            : GetScalarType<T[P], Customer_permissionGroupByOutputType[P]>
        }
      >
    >


  export type customer_permissionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    customer_id?: boolean
    customer?: boolean | customer_permission$customerArgs<ExtArgs>
    customer_resource_permission?: boolean | customer_permission$customer_resource_permissionArgs<ExtArgs>
    _count?: boolean | Customer_permissionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["customer_permission"]>



  export type customer_permissionSelectScalar = {
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    customer_id?: boolean
  }

  export type customer_permissionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "created_at" | "created_by" | "updated_at" | "updated_by" | "customer_id", ExtArgs["result"]["customer_permission"]>
  export type customer_permissionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    customer?: boolean | customer_permission$customerArgs<ExtArgs>
    customer_resource_permission?: boolean | customer_permission$customer_resource_permissionArgs<ExtArgs>
    _count?: boolean | Customer_permissionCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $customer_permissionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "customer_permission"
    objects: {
      customer: Prisma.$customerPayload<ExtArgs> | null
      customer_resource_permission: Prisma.$customer_resource_permissionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      created_at: Date
      created_by: string
      updated_at: Date | null
      updated_by: string | null
      customer_id: string | null
    }, ExtArgs["result"]["customer_permission"]>
    composites: {}
  }

  type customer_permissionGetPayload<S extends boolean | null | undefined | customer_permissionDefaultArgs> = $Result.GetResult<Prisma.$customer_permissionPayload, S>

  type customer_permissionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<customer_permissionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Customer_permissionCountAggregateInputType | true
    }

  export interface customer_permissionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['customer_permission'], meta: { name: 'customer_permission' } }
    /**
     * Find zero or one Customer_permission that matches the filter.
     * @param {customer_permissionFindUniqueArgs} args - Arguments to find a Customer_permission
     * @example
     * // Get one Customer_permission
     * const customer_permission = await prisma.customer_permission.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends customer_permissionFindUniqueArgs>(args: SelectSubset<T, customer_permissionFindUniqueArgs<ExtArgs>>): Prisma__customer_permissionClient<$Result.GetResult<Prisma.$customer_permissionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Customer_permission that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {customer_permissionFindUniqueOrThrowArgs} args - Arguments to find a Customer_permission
     * @example
     * // Get one Customer_permission
     * const customer_permission = await prisma.customer_permission.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends customer_permissionFindUniqueOrThrowArgs>(args: SelectSubset<T, customer_permissionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__customer_permissionClient<$Result.GetResult<Prisma.$customer_permissionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Customer_permission that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customer_permissionFindFirstArgs} args - Arguments to find a Customer_permission
     * @example
     * // Get one Customer_permission
     * const customer_permission = await prisma.customer_permission.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends customer_permissionFindFirstArgs>(args?: SelectSubset<T, customer_permissionFindFirstArgs<ExtArgs>>): Prisma__customer_permissionClient<$Result.GetResult<Prisma.$customer_permissionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Customer_permission that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customer_permissionFindFirstOrThrowArgs} args - Arguments to find a Customer_permission
     * @example
     * // Get one Customer_permission
     * const customer_permission = await prisma.customer_permission.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends customer_permissionFindFirstOrThrowArgs>(args?: SelectSubset<T, customer_permissionFindFirstOrThrowArgs<ExtArgs>>): Prisma__customer_permissionClient<$Result.GetResult<Prisma.$customer_permissionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Customer_permissions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customer_permissionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Customer_permissions
     * const customer_permissions = await prisma.customer_permission.findMany()
     * 
     * // Get first 10 Customer_permissions
     * const customer_permissions = await prisma.customer_permission.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const customer_permissionWithIdOnly = await prisma.customer_permission.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends customer_permissionFindManyArgs>(args?: SelectSubset<T, customer_permissionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$customer_permissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Customer_permission.
     * @param {customer_permissionCreateArgs} args - Arguments to create a Customer_permission.
     * @example
     * // Create one Customer_permission
     * const Customer_permission = await prisma.customer_permission.create({
     *   data: {
     *     // ... data to create a Customer_permission
     *   }
     * })
     * 
     */
    create<T extends customer_permissionCreateArgs>(args: SelectSubset<T, customer_permissionCreateArgs<ExtArgs>>): Prisma__customer_permissionClient<$Result.GetResult<Prisma.$customer_permissionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Customer_permissions.
     * @param {customer_permissionCreateManyArgs} args - Arguments to create many Customer_permissions.
     * @example
     * // Create many Customer_permissions
     * const customer_permission = await prisma.customer_permission.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends customer_permissionCreateManyArgs>(args?: SelectSubset<T, customer_permissionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Customer_permission.
     * @param {customer_permissionDeleteArgs} args - Arguments to delete one Customer_permission.
     * @example
     * // Delete one Customer_permission
     * const Customer_permission = await prisma.customer_permission.delete({
     *   where: {
     *     // ... filter to delete one Customer_permission
     *   }
     * })
     * 
     */
    delete<T extends customer_permissionDeleteArgs>(args: SelectSubset<T, customer_permissionDeleteArgs<ExtArgs>>): Prisma__customer_permissionClient<$Result.GetResult<Prisma.$customer_permissionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Customer_permission.
     * @param {customer_permissionUpdateArgs} args - Arguments to update one Customer_permission.
     * @example
     * // Update one Customer_permission
     * const customer_permission = await prisma.customer_permission.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends customer_permissionUpdateArgs>(args: SelectSubset<T, customer_permissionUpdateArgs<ExtArgs>>): Prisma__customer_permissionClient<$Result.GetResult<Prisma.$customer_permissionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Customer_permissions.
     * @param {customer_permissionDeleteManyArgs} args - Arguments to filter Customer_permissions to delete.
     * @example
     * // Delete a few Customer_permissions
     * const { count } = await prisma.customer_permission.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends customer_permissionDeleteManyArgs>(args?: SelectSubset<T, customer_permissionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Customer_permissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customer_permissionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Customer_permissions
     * const customer_permission = await prisma.customer_permission.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends customer_permissionUpdateManyArgs>(args: SelectSubset<T, customer_permissionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Customer_permission.
     * @param {customer_permissionUpsertArgs} args - Arguments to update or create a Customer_permission.
     * @example
     * // Update or create a Customer_permission
     * const customer_permission = await prisma.customer_permission.upsert({
     *   create: {
     *     // ... data to create a Customer_permission
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Customer_permission we want to update
     *   }
     * })
     */
    upsert<T extends customer_permissionUpsertArgs>(args: SelectSubset<T, customer_permissionUpsertArgs<ExtArgs>>): Prisma__customer_permissionClient<$Result.GetResult<Prisma.$customer_permissionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Customer_permissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customer_permissionCountArgs} args - Arguments to filter Customer_permissions to count.
     * @example
     * // Count the number of Customer_permissions
     * const count = await prisma.customer_permission.count({
     *   where: {
     *     // ... the filter for the Customer_permissions we want to count
     *   }
     * })
    **/
    count<T extends customer_permissionCountArgs>(
      args?: Subset<T, customer_permissionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Customer_permissionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Customer_permission.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Customer_permissionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Customer_permissionAggregateArgs>(args: Subset<T, Customer_permissionAggregateArgs>): Prisma.PrismaPromise<GetCustomer_permissionAggregateType<T>>

    /**
     * Group by Customer_permission.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customer_permissionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends customer_permissionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: customer_permissionGroupByArgs['orderBy'] }
        : { orderBy?: customer_permissionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, customer_permissionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCustomer_permissionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the customer_permission model
   */
  readonly fields: customer_permissionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for customer_permission.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__customer_permissionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    customer<T extends customer_permission$customerArgs<ExtArgs> = {}>(args?: Subset<T, customer_permission$customerArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    customer_resource_permission<T extends customer_permission$customer_resource_permissionArgs<ExtArgs> = {}>(args?: Subset<T, customer_permission$customer_resource_permissionArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$customer_resource_permissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the customer_permission model
   */
  interface customer_permissionFieldRefs {
    readonly id: FieldRef<"customer_permission", 'String'>
    readonly created_at: FieldRef<"customer_permission", 'DateTime'>
    readonly created_by: FieldRef<"customer_permission", 'String'>
    readonly updated_at: FieldRef<"customer_permission", 'DateTime'>
    readonly updated_by: FieldRef<"customer_permission", 'String'>
    readonly customer_id: FieldRef<"customer_permission", 'String'>
  }
    

  // Custom InputTypes
  /**
   * customer_permission findUnique
   */
  export type customer_permissionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_permission
     */
    select?: customer_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_permission
     */
    omit?: customer_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_permissionInclude<ExtArgs> | null
    /**
     * Filter, which customer_permission to fetch.
     */
    where: customer_permissionWhereUniqueInput
  }

  /**
   * customer_permission findUniqueOrThrow
   */
  export type customer_permissionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_permission
     */
    select?: customer_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_permission
     */
    omit?: customer_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_permissionInclude<ExtArgs> | null
    /**
     * Filter, which customer_permission to fetch.
     */
    where: customer_permissionWhereUniqueInput
  }

  /**
   * customer_permission findFirst
   */
  export type customer_permissionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_permission
     */
    select?: customer_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_permission
     */
    omit?: customer_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_permissionInclude<ExtArgs> | null
    /**
     * Filter, which customer_permission to fetch.
     */
    where?: customer_permissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of customer_permissions to fetch.
     */
    orderBy?: customer_permissionOrderByWithRelationInput | customer_permissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for customer_permissions.
     */
    cursor?: customer_permissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` customer_permissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` customer_permissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of customer_permissions.
     */
    distinct?: Customer_permissionScalarFieldEnum | Customer_permissionScalarFieldEnum[]
  }

  /**
   * customer_permission findFirstOrThrow
   */
  export type customer_permissionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_permission
     */
    select?: customer_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_permission
     */
    omit?: customer_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_permissionInclude<ExtArgs> | null
    /**
     * Filter, which customer_permission to fetch.
     */
    where?: customer_permissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of customer_permissions to fetch.
     */
    orderBy?: customer_permissionOrderByWithRelationInput | customer_permissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for customer_permissions.
     */
    cursor?: customer_permissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` customer_permissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` customer_permissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of customer_permissions.
     */
    distinct?: Customer_permissionScalarFieldEnum | Customer_permissionScalarFieldEnum[]
  }

  /**
   * customer_permission findMany
   */
  export type customer_permissionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_permission
     */
    select?: customer_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_permission
     */
    omit?: customer_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_permissionInclude<ExtArgs> | null
    /**
     * Filter, which customer_permissions to fetch.
     */
    where?: customer_permissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of customer_permissions to fetch.
     */
    orderBy?: customer_permissionOrderByWithRelationInput | customer_permissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing customer_permissions.
     */
    cursor?: customer_permissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` customer_permissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` customer_permissions.
     */
    skip?: number
    distinct?: Customer_permissionScalarFieldEnum | Customer_permissionScalarFieldEnum[]
  }

  /**
   * customer_permission create
   */
  export type customer_permissionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_permission
     */
    select?: customer_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_permission
     */
    omit?: customer_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_permissionInclude<ExtArgs> | null
    /**
     * The data needed to create a customer_permission.
     */
    data: XOR<customer_permissionCreateInput, customer_permissionUncheckedCreateInput>
  }

  /**
   * customer_permission createMany
   */
  export type customer_permissionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many customer_permissions.
     */
    data: customer_permissionCreateManyInput | customer_permissionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * customer_permission update
   */
  export type customer_permissionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_permission
     */
    select?: customer_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_permission
     */
    omit?: customer_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_permissionInclude<ExtArgs> | null
    /**
     * The data needed to update a customer_permission.
     */
    data: XOR<customer_permissionUpdateInput, customer_permissionUncheckedUpdateInput>
    /**
     * Choose, which customer_permission to update.
     */
    where: customer_permissionWhereUniqueInput
  }

  /**
   * customer_permission updateMany
   */
  export type customer_permissionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update customer_permissions.
     */
    data: XOR<customer_permissionUpdateManyMutationInput, customer_permissionUncheckedUpdateManyInput>
    /**
     * Filter which customer_permissions to update
     */
    where?: customer_permissionWhereInput
    /**
     * Limit how many customer_permissions to update.
     */
    limit?: number
  }

  /**
   * customer_permission upsert
   */
  export type customer_permissionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_permission
     */
    select?: customer_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_permission
     */
    omit?: customer_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_permissionInclude<ExtArgs> | null
    /**
     * The filter to search for the customer_permission to update in case it exists.
     */
    where: customer_permissionWhereUniqueInput
    /**
     * In case the customer_permission found by the `where` argument doesn't exist, create a new customer_permission with this data.
     */
    create: XOR<customer_permissionCreateInput, customer_permissionUncheckedCreateInput>
    /**
     * In case the customer_permission was found with the provided `where` argument, update it with this data.
     */
    update: XOR<customer_permissionUpdateInput, customer_permissionUncheckedUpdateInput>
  }

  /**
   * customer_permission delete
   */
  export type customer_permissionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_permission
     */
    select?: customer_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_permission
     */
    omit?: customer_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_permissionInclude<ExtArgs> | null
    /**
     * Filter which customer_permission to delete.
     */
    where: customer_permissionWhereUniqueInput
  }

  /**
   * customer_permission deleteMany
   */
  export type customer_permissionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which customer_permissions to delete
     */
    where?: customer_permissionWhereInput
    /**
     * Limit how many customer_permissions to delete.
     */
    limit?: number
  }

  /**
   * customer_permission.customer
   */
  export type customer_permission$customerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    where?: customerWhereInput
  }

  /**
   * customer_permission.customer_resource_permission
   */
  export type customer_permission$customer_resource_permissionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_resource_permission
     */
    select?: customer_resource_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_resource_permission
     */
    omit?: customer_resource_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_resource_permissionInclude<ExtArgs> | null
    where?: customer_resource_permissionWhereInput
    orderBy?: customer_resource_permissionOrderByWithRelationInput | customer_resource_permissionOrderByWithRelationInput[]
    cursor?: customer_resource_permissionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Customer_resource_permissionScalarFieldEnum | Customer_resource_permissionScalarFieldEnum[]
  }

  /**
   * customer_permission without action
   */
  export type customer_permissionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_permission
     */
    select?: customer_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_permission
     */
    omit?: customer_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_permissionInclude<ExtArgs> | null
  }


  /**
   * Model customer_resource_permission
   */

  export type AggregateCustomer_resource_permission = {
    _count: Customer_resource_permissionCountAggregateOutputType | null
    _min: Customer_resource_permissionMinAggregateOutputType | null
    _max: Customer_resource_permissionMaxAggregateOutputType | null
  }

  export type Customer_resource_permissionMinAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    resource_id: string | null
    resource_type: $Enums.customer_resource_permission_resource_type | null
    customer_permission_id: string | null
  }

  export type Customer_resource_permissionMaxAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    resource_id: string | null
    resource_type: $Enums.customer_resource_permission_resource_type | null
    customer_permission_id: string | null
  }

  export type Customer_resource_permissionCountAggregateOutputType = {
    id: number
    created_at: number
    created_by: number
    updated_at: number
    updated_by: number
    resource_id: number
    resource_type: number
    customer_permission_id: number
    _all: number
  }


  export type Customer_resource_permissionMinAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    resource_id?: true
    resource_type?: true
    customer_permission_id?: true
  }

  export type Customer_resource_permissionMaxAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    resource_id?: true
    resource_type?: true
    customer_permission_id?: true
  }

  export type Customer_resource_permissionCountAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    resource_id?: true
    resource_type?: true
    customer_permission_id?: true
    _all?: true
  }

  export type Customer_resource_permissionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which customer_resource_permission to aggregate.
     */
    where?: customer_resource_permissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of customer_resource_permissions to fetch.
     */
    orderBy?: customer_resource_permissionOrderByWithRelationInput | customer_resource_permissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: customer_resource_permissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` customer_resource_permissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` customer_resource_permissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned customer_resource_permissions
    **/
    _count?: true | Customer_resource_permissionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Customer_resource_permissionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Customer_resource_permissionMaxAggregateInputType
  }

  export type GetCustomer_resource_permissionAggregateType<T extends Customer_resource_permissionAggregateArgs> = {
        [P in keyof T & keyof AggregateCustomer_resource_permission]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCustomer_resource_permission[P]>
      : GetScalarType<T[P], AggregateCustomer_resource_permission[P]>
  }




  export type customer_resource_permissionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: customer_resource_permissionWhereInput
    orderBy?: customer_resource_permissionOrderByWithAggregationInput | customer_resource_permissionOrderByWithAggregationInput[]
    by: Customer_resource_permissionScalarFieldEnum[] | Customer_resource_permissionScalarFieldEnum
    having?: customer_resource_permissionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Customer_resource_permissionCountAggregateInputType | true
    _min?: Customer_resource_permissionMinAggregateInputType
    _max?: Customer_resource_permissionMaxAggregateInputType
  }

  export type Customer_resource_permissionGroupByOutputType = {
    id: string
    created_at: Date
    created_by: string
    updated_at: Date | null
    updated_by: string | null
    resource_id: string
    resource_type: $Enums.customer_resource_permission_resource_type
    customer_permission_id: string
    _count: Customer_resource_permissionCountAggregateOutputType | null
    _min: Customer_resource_permissionMinAggregateOutputType | null
    _max: Customer_resource_permissionMaxAggregateOutputType | null
  }

  type GetCustomer_resource_permissionGroupByPayload<T extends customer_resource_permissionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Customer_resource_permissionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Customer_resource_permissionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Customer_resource_permissionGroupByOutputType[P]>
            : GetScalarType<T[P], Customer_resource_permissionGroupByOutputType[P]>
        }
      >
    >


  export type customer_resource_permissionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    resource_id?: boolean
    resource_type?: boolean
    customer_permission_id?: boolean
    customer_permission?: boolean | customer_permissionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["customer_resource_permission"]>



  export type customer_resource_permissionSelectScalar = {
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    resource_id?: boolean
    resource_type?: boolean
    customer_permission_id?: boolean
  }

  export type customer_resource_permissionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "created_at" | "created_by" | "updated_at" | "updated_by" | "resource_id" | "resource_type" | "customer_permission_id", ExtArgs["result"]["customer_resource_permission"]>
  export type customer_resource_permissionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    customer_permission?: boolean | customer_permissionDefaultArgs<ExtArgs>
  }

  export type $customer_resource_permissionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "customer_resource_permission"
    objects: {
      customer_permission: Prisma.$customer_permissionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      created_at: Date
      created_by: string
      updated_at: Date | null
      updated_by: string | null
      resource_id: string
      resource_type: $Enums.customer_resource_permission_resource_type
      customer_permission_id: string
    }, ExtArgs["result"]["customer_resource_permission"]>
    composites: {}
  }

  type customer_resource_permissionGetPayload<S extends boolean | null | undefined | customer_resource_permissionDefaultArgs> = $Result.GetResult<Prisma.$customer_resource_permissionPayload, S>

  type customer_resource_permissionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<customer_resource_permissionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Customer_resource_permissionCountAggregateInputType | true
    }

  export interface customer_resource_permissionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['customer_resource_permission'], meta: { name: 'customer_resource_permission' } }
    /**
     * Find zero or one Customer_resource_permission that matches the filter.
     * @param {customer_resource_permissionFindUniqueArgs} args - Arguments to find a Customer_resource_permission
     * @example
     * // Get one Customer_resource_permission
     * const customer_resource_permission = await prisma.customer_resource_permission.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends customer_resource_permissionFindUniqueArgs>(args: SelectSubset<T, customer_resource_permissionFindUniqueArgs<ExtArgs>>): Prisma__customer_resource_permissionClient<$Result.GetResult<Prisma.$customer_resource_permissionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Customer_resource_permission that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {customer_resource_permissionFindUniqueOrThrowArgs} args - Arguments to find a Customer_resource_permission
     * @example
     * // Get one Customer_resource_permission
     * const customer_resource_permission = await prisma.customer_resource_permission.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends customer_resource_permissionFindUniqueOrThrowArgs>(args: SelectSubset<T, customer_resource_permissionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__customer_resource_permissionClient<$Result.GetResult<Prisma.$customer_resource_permissionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Customer_resource_permission that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customer_resource_permissionFindFirstArgs} args - Arguments to find a Customer_resource_permission
     * @example
     * // Get one Customer_resource_permission
     * const customer_resource_permission = await prisma.customer_resource_permission.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends customer_resource_permissionFindFirstArgs>(args?: SelectSubset<T, customer_resource_permissionFindFirstArgs<ExtArgs>>): Prisma__customer_resource_permissionClient<$Result.GetResult<Prisma.$customer_resource_permissionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Customer_resource_permission that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customer_resource_permissionFindFirstOrThrowArgs} args - Arguments to find a Customer_resource_permission
     * @example
     * // Get one Customer_resource_permission
     * const customer_resource_permission = await prisma.customer_resource_permission.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends customer_resource_permissionFindFirstOrThrowArgs>(args?: SelectSubset<T, customer_resource_permissionFindFirstOrThrowArgs<ExtArgs>>): Prisma__customer_resource_permissionClient<$Result.GetResult<Prisma.$customer_resource_permissionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Customer_resource_permissions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customer_resource_permissionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Customer_resource_permissions
     * const customer_resource_permissions = await prisma.customer_resource_permission.findMany()
     * 
     * // Get first 10 Customer_resource_permissions
     * const customer_resource_permissions = await prisma.customer_resource_permission.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const customer_resource_permissionWithIdOnly = await prisma.customer_resource_permission.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends customer_resource_permissionFindManyArgs>(args?: SelectSubset<T, customer_resource_permissionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$customer_resource_permissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Customer_resource_permission.
     * @param {customer_resource_permissionCreateArgs} args - Arguments to create a Customer_resource_permission.
     * @example
     * // Create one Customer_resource_permission
     * const Customer_resource_permission = await prisma.customer_resource_permission.create({
     *   data: {
     *     // ... data to create a Customer_resource_permission
     *   }
     * })
     * 
     */
    create<T extends customer_resource_permissionCreateArgs>(args: SelectSubset<T, customer_resource_permissionCreateArgs<ExtArgs>>): Prisma__customer_resource_permissionClient<$Result.GetResult<Prisma.$customer_resource_permissionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Customer_resource_permissions.
     * @param {customer_resource_permissionCreateManyArgs} args - Arguments to create many Customer_resource_permissions.
     * @example
     * // Create many Customer_resource_permissions
     * const customer_resource_permission = await prisma.customer_resource_permission.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends customer_resource_permissionCreateManyArgs>(args?: SelectSubset<T, customer_resource_permissionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Customer_resource_permission.
     * @param {customer_resource_permissionDeleteArgs} args - Arguments to delete one Customer_resource_permission.
     * @example
     * // Delete one Customer_resource_permission
     * const Customer_resource_permission = await prisma.customer_resource_permission.delete({
     *   where: {
     *     // ... filter to delete one Customer_resource_permission
     *   }
     * })
     * 
     */
    delete<T extends customer_resource_permissionDeleteArgs>(args: SelectSubset<T, customer_resource_permissionDeleteArgs<ExtArgs>>): Prisma__customer_resource_permissionClient<$Result.GetResult<Prisma.$customer_resource_permissionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Customer_resource_permission.
     * @param {customer_resource_permissionUpdateArgs} args - Arguments to update one Customer_resource_permission.
     * @example
     * // Update one Customer_resource_permission
     * const customer_resource_permission = await prisma.customer_resource_permission.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends customer_resource_permissionUpdateArgs>(args: SelectSubset<T, customer_resource_permissionUpdateArgs<ExtArgs>>): Prisma__customer_resource_permissionClient<$Result.GetResult<Prisma.$customer_resource_permissionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Customer_resource_permissions.
     * @param {customer_resource_permissionDeleteManyArgs} args - Arguments to filter Customer_resource_permissions to delete.
     * @example
     * // Delete a few Customer_resource_permissions
     * const { count } = await prisma.customer_resource_permission.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends customer_resource_permissionDeleteManyArgs>(args?: SelectSubset<T, customer_resource_permissionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Customer_resource_permissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customer_resource_permissionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Customer_resource_permissions
     * const customer_resource_permission = await prisma.customer_resource_permission.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends customer_resource_permissionUpdateManyArgs>(args: SelectSubset<T, customer_resource_permissionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Customer_resource_permission.
     * @param {customer_resource_permissionUpsertArgs} args - Arguments to update or create a Customer_resource_permission.
     * @example
     * // Update or create a Customer_resource_permission
     * const customer_resource_permission = await prisma.customer_resource_permission.upsert({
     *   create: {
     *     // ... data to create a Customer_resource_permission
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Customer_resource_permission we want to update
     *   }
     * })
     */
    upsert<T extends customer_resource_permissionUpsertArgs>(args: SelectSubset<T, customer_resource_permissionUpsertArgs<ExtArgs>>): Prisma__customer_resource_permissionClient<$Result.GetResult<Prisma.$customer_resource_permissionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Customer_resource_permissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customer_resource_permissionCountArgs} args - Arguments to filter Customer_resource_permissions to count.
     * @example
     * // Count the number of Customer_resource_permissions
     * const count = await prisma.customer_resource_permission.count({
     *   where: {
     *     // ... the filter for the Customer_resource_permissions we want to count
     *   }
     * })
    **/
    count<T extends customer_resource_permissionCountArgs>(
      args?: Subset<T, customer_resource_permissionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Customer_resource_permissionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Customer_resource_permission.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Customer_resource_permissionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Customer_resource_permissionAggregateArgs>(args: Subset<T, Customer_resource_permissionAggregateArgs>): Prisma.PrismaPromise<GetCustomer_resource_permissionAggregateType<T>>

    /**
     * Group by Customer_resource_permission.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customer_resource_permissionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends customer_resource_permissionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: customer_resource_permissionGroupByArgs['orderBy'] }
        : { orderBy?: customer_resource_permissionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, customer_resource_permissionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCustomer_resource_permissionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the customer_resource_permission model
   */
  readonly fields: customer_resource_permissionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for customer_resource_permission.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__customer_resource_permissionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    customer_permission<T extends customer_permissionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, customer_permissionDefaultArgs<ExtArgs>>): Prisma__customer_permissionClient<$Result.GetResult<Prisma.$customer_permissionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the customer_resource_permission model
   */
  interface customer_resource_permissionFieldRefs {
    readonly id: FieldRef<"customer_resource_permission", 'String'>
    readonly created_at: FieldRef<"customer_resource_permission", 'DateTime'>
    readonly created_by: FieldRef<"customer_resource_permission", 'String'>
    readonly updated_at: FieldRef<"customer_resource_permission", 'DateTime'>
    readonly updated_by: FieldRef<"customer_resource_permission", 'String'>
    readonly resource_id: FieldRef<"customer_resource_permission", 'String'>
    readonly resource_type: FieldRef<"customer_resource_permission", 'customer_resource_permission_resource_type'>
    readonly customer_permission_id: FieldRef<"customer_resource_permission", 'String'>
  }
    

  // Custom InputTypes
  /**
   * customer_resource_permission findUnique
   */
  export type customer_resource_permissionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_resource_permission
     */
    select?: customer_resource_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_resource_permission
     */
    omit?: customer_resource_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_resource_permissionInclude<ExtArgs> | null
    /**
     * Filter, which customer_resource_permission to fetch.
     */
    where: customer_resource_permissionWhereUniqueInput
  }

  /**
   * customer_resource_permission findUniqueOrThrow
   */
  export type customer_resource_permissionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_resource_permission
     */
    select?: customer_resource_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_resource_permission
     */
    omit?: customer_resource_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_resource_permissionInclude<ExtArgs> | null
    /**
     * Filter, which customer_resource_permission to fetch.
     */
    where: customer_resource_permissionWhereUniqueInput
  }

  /**
   * customer_resource_permission findFirst
   */
  export type customer_resource_permissionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_resource_permission
     */
    select?: customer_resource_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_resource_permission
     */
    omit?: customer_resource_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_resource_permissionInclude<ExtArgs> | null
    /**
     * Filter, which customer_resource_permission to fetch.
     */
    where?: customer_resource_permissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of customer_resource_permissions to fetch.
     */
    orderBy?: customer_resource_permissionOrderByWithRelationInput | customer_resource_permissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for customer_resource_permissions.
     */
    cursor?: customer_resource_permissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` customer_resource_permissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` customer_resource_permissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of customer_resource_permissions.
     */
    distinct?: Customer_resource_permissionScalarFieldEnum | Customer_resource_permissionScalarFieldEnum[]
  }

  /**
   * customer_resource_permission findFirstOrThrow
   */
  export type customer_resource_permissionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_resource_permission
     */
    select?: customer_resource_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_resource_permission
     */
    omit?: customer_resource_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_resource_permissionInclude<ExtArgs> | null
    /**
     * Filter, which customer_resource_permission to fetch.
     */
    where?: customer_resource_permissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of customer_resource_permissions to fetch.
     */
    orderBy?: customer_resource_permissionOrderByWithRelationInput | customer_resource_permissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for customer_resource_permissions.
     */
    cursor?: customer_resource_permissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` customer_resource_permissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` customer_resource_permissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of customer_resource_permissions.
     */
    distinct?: Customer_resource_permissionScalarFieldEnum | Customer_resource_permissionScalarFieldEnum[]
  }

  /**
   * customer_resource_permission findMany
   */
  export type customer_resource_permissionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_resource_permission
     */
    select?: customer_resource_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_resource_permission
     */
    omit?: customer_resource_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_resource_permissionInclude<ExtArgs> | null
    /**
     * Filter, which customer_resource_permissions to fetch.
     */
    where?: customer_resource_permissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of customer_resource_permissions to fetch.
     */
    orderBy?: customer_resource_permissionOrderByWithRelationInput | customer_resource_permissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing customer_resource_permissions.
     */
    cursor?: customer_resource_permissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` customer_resource_permissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` customer_resource_permissions.
     */
    skip?: number
    distinct?: Customer_resource_permissionScalarFieldEnum | Customer_resource_permissionScalarFieldEnum[]
  }

  /**
   * customer_resource_permission create
   */
  export type customer_resource_permissionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_resource_permission
     */
    select?: customer_resource_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_resource_permission
     */
    omit?: customer_resource_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_resource_permissionInclude<ExtArgs> | null
    /**
     * The data needed to create a customer_resource_permission.
     */
    data: XOR<customer_resource_permissionCreateInput, customer_resource_permissionUncheckedCreateInput>
  }

  /**
   * customer_resource_permission createMany
   */
  export type customer_resource_permissionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many customer_resource_permissions.
     */
    data: customer_resource_permissionCreateManyInput | customer_resource_permissionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * customer_resource_permission update
   */
  export type customer_resource_permissionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_resource_permission
     */
    select?: customer_resource_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_resource_permission
     */
    omit?: customer_resource_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_resource_permissionInclude<ExtArgs> | null
    /**
     * The data needed to update a customer_resource_permission.
     */
    data: XOR<customer_resource_permissionUpdateInput, customer_resource_permissionUncheckedUpdateInput>
    /**
     * Choose, which customer_resource_permission to update.
     */
    where: customer_resource_permissionWhereUniqueInput
  }

  /**
   * customer_resource_permission updateMany
   */
  export type customer_resource_permissionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update customer_resource_permissions.
     */
    data: XOR<customer_resource_permissionUpdateManyMutationInput, customer_resource_permissionUncheckedUpdateManyInput>
    /**
     * Filter which customer_resource_permissions to update
     */
    where?: customer_resource_permissionWhereInput
    /**
     * Limit how many customer_resource_permissions to update.
     */
    limit?: number
  }

  /**
   * customer_resource_permission upsert
   */
  export type customer_resource_permissionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_resource_permission
     */
    select?: customer_resource_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_resource_permission
     */
    omit?: customer_resource_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_resource_permissionInclude<ExtArgs> | null
    /**
     * The filter to search for the customer_resource_permission to update in case it exists.
     */
    where: customer_resource_permissionWhereUniqueInput
    /**
     * In case the customer_resource_permission found by the `where` argument doesn't exist, create a new customer_resource_permission with this data.
     */
    create: XOR<customer_resource_permissionCreateInput, customer_resource_permissionUncheckedCreateInput>
    /**
     * In case the customer_resource_permission was found with the provided `where` argument, update it with this data.
     */
    update: XOR<customer_resource_permissionUpdateInput, customer_resource_permissionUncheckedUpdateInput>
  }

  /**
   * customer_resource_permission delete
   */
  export type customer_resource_permissionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_resource_permission
     */
    select?: customer_resource_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_resource_permission
     */
    omit?: customer_resource_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_resource_permissionInclude<ExtArgs> | null
    /**
     * Filter which customer_resource_permission to delete.
     */
    where: customer_resource_permissionWhereUniqueInput
  }

  /**
   * customer_resource_permission deleteMany
   */
  export type customer_resource_permissionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which customer_resource_permissions to delete
     */
    where?: customer_resource_permissionWhereInput
    /**
     * Limit how many customer_resource_permissions to delete.
     */
    limit?: number
  }

  /**
   * customer_resource_permission without action
   */
  export type customer_resource_permissionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer_resource_permission
     */
    select?: customer_resource_permissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer_resource_permission
     */
    omit?: customer_resource_permissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customer_resource_permissionInclude<ExtArgs> | null
  }


  /**
   * Model franchise
   */

  export type AggregateFranchise = {
    _count: FranchiseCountAggregateOutputType | null
    _min: FranchiseMinAggregateOutputType | null
    _max: FranchiseMaxAggregateOutputType | null
  }

  export type FranchiseMinAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    company_name: string | null
    logo_img: string | null
  }

  export type FranchiseMaxAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    company_name: string | null
    logo_img: string | null
  }

  export type FranchiseCountAggregateOutputType = {
    id: number
    created_at: number
    created_by: number
    updated_at: number
    updated_by: number
    company_name: number
    logo_img: number
    _all: number
  }


  export type FranchiseMinAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    company_name?: true
    logo_img?: true
  }

  export type FranchiseMaxAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    company_name?: true
    logo_img?: true
  }

  export type FranchiseCountAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    company_name?: true
    logo_img?: true
    _all?: true
  }

  export type FranchiseAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which franchise to aggregate.
     */
    where?: franchiseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of franchises to fetch.
     */
    orderBy?: franchiseOrderByWithRelationInput | franchiseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: franchiseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` franchises from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` franchises.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned franchises
    **/
    _count?: true | FranchiseCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FranchiseMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FranchiseMaxAggregateInputType
  }

  export type GetFranchiseAggregateType<T extends FranchiseAggregateArgs> = {
        [P in keyof T & keyof AggregateFranchise]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFranchise[P]>
      : GetScalarType<T[P], AggregateFranchise[P]>
  }




  export type franchiseGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: franchiseWhereInput
    orderBy?: franchiseOrderByWithAggregationInput | franchiseOrderByWithAggregationInput[]
    by: FranchiseScalarFieldEnum[] | FranchiseScalarFieldEnum
    having?: franchiseScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FranchiseCountAggregateInputType | true
    _min?: FranchiseMinAggregateInputType
    _max?: FranchiseMaxAggregateInputType
  }

  export type FranchiseGroupByOutputType = {
    id: string
    created_at: Date
    created_by: string
    updated_at: Date | null
    updated_by: string | null
    company_name: string | null
    logo_img: string | null
    _count: FranchiseCountAggregateOutputType | null
    _min: FranchiseMinAggregateOutputType | null
    _max: FranchiseMaxAggregateOutputType | null
  }

  type GetFranchiseGroupByPayload<T extends franchiseGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FranchiseGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FranchiseGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FranchiseGroupByOutputType[P]>
            : GetScalarType<T[P], FranchiseGroupByOutputType[P]>
        }
      >
    >


  export type franchiseSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    company_name?: boolean
    logo_img?: boolean
    customer?: boolean | franchise$customerArgs<ExtArgs>
    upload_file?: boolean | franchise$upload_fileArgs<ExtArgs>
    lecture?: boolean | franchise$lectureArgs<ExtArgs>
    medium?: boolean | franchise$mediumArgs<ExtArgs>
    member?: boolean | franchise$memberArgs<ExtArgs>
    merchant?: boolean | franchise$merchantArgs<ExtArgs>
    teacher?: boolean | franchise$teacherArgs<ExtArgs>
    tracking?: boolean | franchise$trackingArgs<ExtArgs>
    tracking_history?: boolean | franchise$tracking_historyArgs<ExtArgs>
    _count?: boolean | FranchiseCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["franchise"]>



  export type franchiseSelectScalar = {
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    company_name?: boolean
    logo_img?: boolean
  }

  export type franchiseOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "created_at" | "created_by" | "updated_at" | "updated_by" | "company_name" | "logo_img", ExtArgs["result"]["franchise"]>
  export type franchiseInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    customer?: boolean | franchise$customerArgs<ExtArgs>
    upload_file?: boolean | franchise$upload_fileArgs<ExtArgs>
    lecture?: boolean | franchise$lectureArgs<ExtArgs>
    medium?: boolean | franchise$mediumArgs<ExtArgs>
    member?: boolean | franchise$memberArgs<ExtArgs>
    merchant?: boolean | franchise$merchantArgs<ExtArgs>
    teacher?: boolean | franchise$teacherArgs<ExtArgs>
    tracking?: boolean | franchise$trackingArgs<ExtArgs>
    tracking_history?: boolean | franchise$tracking_historyArgs<ExtArgs>
    _count?: boolean | FranchiseCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $franchisePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "franchise"
    objects: {
      customer: Prisma.$customerPayload<ExtArgs>[]
      upload_file: Prisma.$upload_filePayload<ExtArgs> | null
      lecture: Prisma.$lecturePayload<ExtArgs>[]
      medium: Prisma.$mediumPayload<ExtArgs>[]
      member: Prisma.$memberPayload<ExtArgs>[]
      merchant: Prisma.$merchantPayload<ExtArgs>[]
      teacher: Prisma.$teacherPayload<ExtArgs>[]
      tracking: Prisma.$trackingPayload<ExtArgs>[]
      tracking_history: Prisma.$tracking_historyPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      created_at: Date
      created_by: string
      updated_at: Date | null
      updated_by: string | null
      company_name: string | null
      logo_img: string | null
    }, ExtArgs["result"]["franchise"]>
    composites: {}
  }

  type franchiseGetPayload<S extends boolean | null | undefined | franchiseDefaultArgs> = $Result.GetResult<Prisma.$franchisePayload, S>

  type franchiseCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<franchiseFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FranchiseCountAggregateInputType | true
    }

  export interface franchiseDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['franchise'], meta: { name: 'franchise' } }
    /**
     * Find zero or one Franchise that matches the filter.
     * @param {franchiseFindUniqueArgs} args - Arguments to find a Franchise
     * @example
     * // Get one Franchise
     * const franchise = await prisma.franchise.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends franchiseFindUniqueArgs>(args: SelectSubset<T, franchiseFindUniqueArgs<ExtArgs>>): Prisma__franchiseClient<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Franchise that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {franchiseFindUniqueOrThrowArgs} args - Arguments to find a Franchise
     * @example
     * // Get one Franchise
     * const franchise = await prisma.franchise.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends franchiseFindUniqueOrThrowArgs>(args: SelectSubset<T, franchiseFindUniqueOrThrowArgs<ExtArgs>>): Prisma__franchiseClient<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Franchise that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {franchiseFindFirstArgs} args - Arguments to find a Franchise
     * @example
     * // Get one Franchise
     * const franchise = await prisma.franchise.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends franchiseFindFirstArgs>(args?: SelectSubset<T, franchiseFindFirstArgs<ExtArgs>>): Prisma__franchiseClient<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Franchise that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {franchiseFindFirstOrThrowArgs} args - Arguments to find a Franchise
     * @example
     * // Get one Franchise
     * const franchise = await prisma.franchise.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends franchiseFindFirstOrThrowArgs>(args?: SelectSubset<T, franchiseFindFirstOrThrowArgs<ExtArgs>>): Prisma__franchiseClient<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Franchises that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {franchiseFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Franchises
     * const franchises = await prisma.franchise.findMany()
     * 
     * // Get first 10 Franchises
     * const franchises = await prisma.franchise.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const franchiseWithIdOnly = await prisma.franchise.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends franchiseFindManyArgs>(args?: SelectSubset<T, franchiseFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Franchise.
     * @param {franchiseCreateArgs} args - Arguments to create a Franchise.
     * @example
     * // Create one Franchise
     * const Franchise = await prisma.franchise.create({
     *   data: {
     *     // ... data to create a Franchise
     *   }
     * })
     * 
     */
    create<T extends franchiseCreateArgs>(args: SelectSubset<T, franchiseCreateArgs<ExtArgs>>): Prisma__franchiseClient<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Franchises.
     * @param {franchiseCreateManyArgs} args - Arguments to create many Franchises.
     * @example
     * // Create many Franchises
     * const franchise = await prisma.franchise.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends franchiseCreateManyArgs>(args?: SelectSubset<T, franchiseCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Franchise.
     * @param {franchiseDeleteArgs} args - Arguments to delete one Franchise.
     * @example
     * // Delete one Franchise
     * const Franchise = await prisma.franchise.delete({
     *   where: {
     *     // ... filter to delete one Franchise
     *   }
     * })
     * 
     */
    delete<T extends franchiseDeleteArgs>(args: SelectSubset<T, franchiseDeleteArgs<ExtArgs>>): Prisma__franchiseClient<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Franchise.
     * @param {franchiseUpdateArgs} args - Arguments to update one Franchise.
     * @example
     * // Update one Franchise
     * const franchise = await prisma.franchise.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends franchiseUpdateArgs>(args: SelectSubset<T, franchiseUpdateArgs<ExtArgs>>): Prisma__franchiseClient<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Franchises.
     * @param {franchiseDeleteManyArgs} args - Arguments to filter Franchises to delete.
     * @example
     * // Delete a few Franchises
     * const { count } = await prisma.franchise.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends franchiseDeleteManyArgs>(args?: SelectSubset<T, franchiseDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Franchises.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {franchiseUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Franchises
     * const franchise = await prisma.franchise.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends franchiseUpdateManyArgs>(args: SelectSubset<T, franchiseUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Franchise.
     * @param {franchiseUpsertArgs} args - Arguments to update or create a Franchise.
     * @example
     * // Update or create a Franchise
     * const franchise = await prisma.franchise.upsert({
     *   create: {
     *     // ... data to create a Franchise
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Franchise we want to update
     *   }
     * })
     */
    upsert<T extends franchiseUpsertArgs>(args: SelectSubset<T, franchiseUpsertArgs<ExtArgs>>): Prisma__franchiseClient<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Franchises.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {franchiseCountArgs} args - Arguments to filter Franchises to count.
     * @example
     * // Count the number of Franchises
     * const count = await prisma.franchise.count({
     *   where: {
     *     // ... the filter for the Franchises we want to count
     *   }
     * })
    **/
    count<T extends franchiseCountArgs>(
      args?: Subset<T, franchiseCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FranchiseCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Franchise.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FranchiseAggregateArgs>(args: Subset<T, FranchiseAggregateArgs>): Prisma.PrismaPromise<GetFranchiseAggregateType<T>>

    /**
     * Group by Franchise.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {franchiseGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends franchiseGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: franchiseGroupByArgs['orderBy'] }
        : { orderBy?: franchiseGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, franchiseGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFranchiseGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the franchise model
   */
  readonly fields: franchiseFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for franchise.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__franchiseClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    customer<T extends franchise$customerArgs<ExtArgs> = {}>(args?: Subset<T, franchise$customerArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    upload_file<T extends franchise$upload_fileArgs<ExtArgs> = {}>(args?: Subset<T, franchise$upload_fileArgs<ExtArgs>>): Prisma__upload_fileClient<$Result.GetResult<Prisma.$upload_filePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    lecture<T extends franchise$lectureArgs<ExtArgs> = {}>(args?: Subset<T, franchise$lectureArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$lecturePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    medium<T extends franchise$mediumArgs<ExtArgs> = {}>(args?: Subset<T, franchise$mediumArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$mediumPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    member<T extends franchise$memberArgs<ExtArgs> = {}>(args?: Subset<T, franchise$memberArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$memberPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    merchant<T extends franchise$merchantArgs<ExtArgs> = {}>(args?: Subset<T, franchise$merchantArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$merchantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    teacher<T extends franchise$teacherArgs<ExtArgs> = {}>(args?: Subset<T, franchise$teacherArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$teacherPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tracking<T extends franchise$trackingArgs<ExtArgs> = {}>(args?: Subset<T, franchise$trackingArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$trackingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tracking_history<T extends franchise$tracking_historyArgs<ExtArgs> = {}>(args?: Subset<T, franchise$tracking_historyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$tracking_historyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the franchise model
   */
  interface franchiseFieldRefs {
    readonly id: FieldRef<"franchise", 'String'>
    readonly created_at: FieldRef<"franchise", 'DateTime'>
    readonly created_by: FieldRef<"franchise", 'String'>
    readonly updated_at: FieldRef<"franchise", 'DateTime'>
    readonly updated_by: FieldRef<"franchise", 'String'>
    readonly company_name: FieldRef<"franchise", 'String'>
    readonly logo_img: FieldRef<"franchise", 'String'>
  }
    

  // Custom InputTypes
  /**
   * franchise findUnique
   */
  export type franchiseFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    /**
     * Filter, which franchise to fetch.
     */
    where: franchiseWhereUniqueInput
  }

  /**
   * franchise findUniqueOrThrow
   */
  export type franchiseFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    /**
     * Filter, which franchise to fetch.
     */
    where: franchiseWhereUniqueInput
  }

  /**
   * franchise findFirst
   */
  export type franchiseFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    /**
     * Filter, which franchise to fetch.
     */
    where?: franchiseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of franchises to fetch.
     */
    orderBy?: franchiseOrderByWithRelationInput | franchiseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for franchises.
     */
    cursor?: franchiseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` franchises from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` franchises.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of franchises.
     */
    distinct?: FranchiseScalarFieldEnum | FranchiseScalarFieldEnum[]
  }

  /**
   * franchise findFirstOrThrow
   */
  export type franchiseFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    /**
     * Filter, which franchise to fetch.
     */
    where?: franchiseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of franchises to fetch.
     */
    orderBy?: franchiseOrderByWithRelationInput | franchiseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for franchises.
     */
    cursor?: franchiseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` franchises from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` franchises.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of franchises.
     */
    distinct?: FranchiseScalarFieldEnum | FranchiseScalarFieldEnum[]
  }

  /**
   * franchise findMany
   */
  export type franchiseFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    /**
     * Filter, which franchises to fetch.
     */
    where?: franchiseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of franchises to fetch.
     */
    orderBy?: franchiseOrderByWithRelationInput | franchiseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing franchises.
     */
    cursor?: franchiseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` franchises from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` franchises.
     */
    skip?: number
    distinct?: FranchiseScalarFieldEnum | FranchiseScalarFieldEnum[]
  }

  /**
   * franchise create
   */
  export type franchiseCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    /**
     * The data needed to create a franchise.
     */
    data: XOR<franchiseCreateInput, franchiseUncheckedCreateInput>
  }

  /**
   * franchise createMany
   */
  export type franchiseCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many franchises.
     */
    data: franchiseCreateManyInput | franchiseCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * franchise update
   */
  export type franchiseUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    /**
     * The data needed to update a franchise.
     */
    data: XOR<franchiseUpdateInput, franchiseUncheckedUpdateInput>
    /**
     * Choose, which franchise to update.
     */
    where: franchiseWhereUniqueInput
  }

  /**
   * franchise updateMany
   */
  export type franchiseUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update franchises.
     */
    data: XOR<franchiseUpdateManyMutationInput, franchiseUncheckedUpdateManyInput>
    /**
     * Filter which franchises to update
     */
    where?: franchiseWhereInput
    /**
     * Limit how many franchises to update.
     */
    limit?: number
  }

  /**
   * franchise upsert
   */
  export type franchiseUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    /**
     * The filter to search for the franchise to update in case it exists.
     */
    where: franchiseWhereUniqueInput
    /**
     * In case the franchise found by the `where` argument doesn't exist, create a new franchise with this data.
     */
    create: XOR<franchiseCreateInput, franchiseUncheckedCreateInput>
    /**
     * In case the franchise was found with the provided `where` argument, update it with this data.
     */
    update: XOR<franchiseUpdateInput, franchiseUncheckedUpdateInput>
  }

  /**
   * franchise delete
   */
  export type franchiseDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    /**
     * Filter which franchise to delete.
     */
    where: franchiseWhereUniqueInput
  }

  /**
   * franchise deleteMany
   */
  export type franchiseDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which franchises to delete
     */
    where?: franchiseWhereInput
    /**
     * Limit how many franchises to delete.
     */
    limit?: number
  }

  /**
   * franchise.customer
   */
  export type franchise$customerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    where?: customerWhereInput
    orderBy?: customerOrderByWithRelationInput | customerOrderByWithRelationInput[]
    cursor?: customerWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CustomerScalarFieldEnum | CustomerScalarFieldEnum[]
  }

  /**
   * franchise.upload_file
   */
  export type franchise$upload_fileArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the upload_file
     */
    select?: upload_fileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the upload_file
     */
    omit?: upload_fileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: upload_fileInclude<ExtArgs> | null
    where?: upload_fileWhereInput
  }

  /**
   * franchise.lecture
   */
  export type franchise$lectureArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lecture
     */
    select?: lectureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the lecture
     */
    omit?: lectureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: lectureInclude<ExtArgs> | null
    where?: lectureWhereInput
    orderBy?: lectureOrderByWithRelationInput | lectureOrderByWithRelationInput[]
    cursor?: lectureWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LectureScalarFieldEnum | LectureScalarFieldEnum[]
  }

  /**
   * franchise.medium
   */
  export type franchise$mediumArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medium
     */
    select?: mediumSelect<ExtArgs> | null
    /**
     * Omit specific fields from the medium
     */
    omit?: mediumOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: mediumInclude<ExtArgs> | null
    where?: mediumWhereInput
    orderBy?: mediumOrderByWithRelationInput | mediumOrderByWithRelationInput[]
    cursor?: mediumWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MediumScalarFieldEnum | MediumScalarFieldEnum[]
  }

  /**
   * franchise.member
   */
  export type franchise$memberArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the member
     */
    select?: memberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the member
     */
    omit?: memberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: memberInclude<ExtArgs> | null
    where?: memberWhereInput
    orderBy?: memberOrderByWithRelationInput | memberOrderByWithRelationInput[]
    cursor?: memberWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MemberScalarFieldEnum | MemberScalarFieldEnum[]
  }

  /**
   * franchise.merchant
   */
  export type franchise$merchantArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the merchant
     */
    select?: merchantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the merchant
     */
    omit?: merchantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: merchantInclude<ExtArgs> | null
    where?: merchantWhereInput
    orderBy?: merchantOrderByWithRelationInput | merchantOrderByWithRelationInput[]
    cursor?: merchantWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MerchantScalarFieldEnum | MerchantScalarFieldEnum[]
  }

  /**
   * franchise.teacher
   */
  export type franchise$teacherArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the teacher
     */
    select?: teacherSelect<ExtArgs> | null
    /**
     * Omit specific fields from the teacher
     */
    omit?: teacherOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: teacherInclude<ExtArgs> | null
    where?: teacherWhereInput
    orderBy?: teacherOrderByWithRelationInput | teacherOrderByWithRelationInput[]
    cursor?: teacherWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TeacherScalarFieldEnum | TeacherScalarFieldEnum[]
  }

  /**
   * franchise.tracking
   */
  export type franchise$trackingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking
     */
    select?: trackingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking
     */
    omit?: trackingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trackingInclude<ExtArgs> | null
    where?: trackingWhereInput
    orderBy?: trackingOrderByWithRelationInput | trackingOrderByWithRelationInput[]
    cursor?: trackingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TrackingScalarFieldEnum | TrackingScalarFieldEnum[]
  }

  /**
   * franchise.tracking_history
   */
  export type franchise$tracking_historyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking_history
     */
    select?: tracking_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking_history
     */
    omit?: tracking_historyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tracking_historyInclude<ExtArgs> | null
    where?: tracking_historyWhereInput
    orderBy?: tracking_historyOrderByWithRelationInput | tracking_historyOrderByWithRelationInput[]
    cursor?: tracking_historyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Tracking_historyScalarFieldEnum | Tracking_historyScalarFieldEnum[]
  }

  /**
   * franchise without action
   */
  export type franchiseDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
  }


  /**
   * Model lecture
   */

  export type AggregateLecture = {
    _count: LectureCountAggregateOutputType | null
    _min: LectureMinAggregateOutputType | null
    _max: LectureMaxAggregateOutputType | null
  }

  export type LectureMinAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    is_paid: boolean | null
    landing_url: string | null
    name: string | null
    franchise_id: string | null
    teacher_id: string | null
  }

  export type LectureMaxAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    is_paid: boolean | null
    landing_url: string | null
    name: string | null
    franchise_id: string | null
    teacher_id: string | null
  }

  export type LectureCountAggregateOutputType = {
    id: number
    created_at: number
    created_by: number
    updated_at: number
    updated_by: number
    is_paid: number
    landing_url: number
    name: number
    franchise_id: number
    teacher_id: number
    _all: number
  }


  export type LectureMinAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    is_paid?: true
    landing_url?: true
    name?: true
    franchise_id?: true
    teacher_id?: true
  }

  export type LectureMaxAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    is_paid?: true
    landing_url?: true
    name?: true
    franchise_id?: true
    teacher_id?: true
  }

  export type LectureCountAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    is_paid?: true
    landing_url?: true
    name?: true
    franchise_id?: true
    teacher_id?: true
    _all?: true
  }

  export type LectureAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which lecture to aggregate.
     */
    where?: lectureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of lectures to fetch.
     */
    orderBy?: lectureOrderByWithRelationInput | lectureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: lectureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` lectures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` lectures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned lectures
    **/
    _count?: true | LectureCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LectureMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LectureMaxAggregateInputType
  }

  export type GetLectureAggregateType<T extends LectureAggregateArgs> = {
        [P in keyof T & keyof AggregateLecture]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLecture[P]>
      : GetScalarType<T[P], AggregateLecture[P]>
  }




  export type lectureGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: lectureWhereInput
    orderBy?: lectureOrderByWithAggregationInput | lectureOrderByWithAggregationInput[]
    by: LectureScalarFieldEnum[] | LectureScalarFieldEnum
    having?: lectureScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LectureCountAggregateInputType | true
    _min?: LectureMinAggregateInputType
    _max?: LectureMaxAggregateInputType
  }

  export type LectureGroupByOutputType = {
    id: string
    created_at: Date
    created_by: string
    updated_at: Date | null
    updated_by: string | null
    is_paid: boolean
    landing_url: string | null
    name: string
    franchise_id: string | null
    teacher_id: string | null
    _count: LectureCountAggregateOutputType | null
    _min: LectureMinAggregateOutputType | null
    _max: LectureMaxAggregateOutputType | null
  }

  type GetLectureGroupByPayload<T extends lectureGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LectureGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LectureGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LectureGroupByOutputType[P]>
            : GetScalarType<T[P], LectureGroupByOutputType[P]>
        }
      >
    >


  export type lectureSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    is_paid?: boolean
    landing_url?: boolean
    name?: boolean
    franchise_id?: boolean
    teacher_id?: boolean
    teacher?: boolean | lecture$teacherArgs<ExtArgs>
    franchise?: boolean | lecture$franchiseArgs<ExtArgs>
    tracking?: boolean | lecture$trackingArgs<ExtArgs>
    tracking_history?: boolean | lecture$tracking_historyArgs<ExtArgs>
    _count?: boolean | LectureCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["lecture"]>



  export type lectureSelectScalar = {
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    is_paid?: boolean
    landing_url?: boolean
    name?: boolean
    franchise_id?: boolean
    teacher_id?: boolean
  }

  export type lectureOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "created_at" | "created_by" | "updated_at" | "updated_by" | "is_paid" | "landing_url" | "name" | "franchise_id" | "teacher_id", ExtArgs["result"]["lecture"]>
  export type lectureInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    teacher?: boolean | lecture$teacherArgs<ExtArgs>
    franchise?: boolean | lecture$franchiseArgs<ExtArgs>
    tracking?: boolean | lecture$trackingArgs<ExtArgs>
    tracking_history?: boolean | lecture$tracking_historyArgs<ExtArgs>
    _count?: boolean | LectureCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $lecturePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "lecture"
    objects: {
      teacher: Prisma.$teacherPayload<ExtArgs> | null
      franchise: Prisma.$franchisePayload<ExtArgs> | null
      tracking: Prisma.$trackingPayload<ExtArgs>[]
      tracking_history: Prisma.$tracking_historyPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      created_at: Date
      created_by: string
      updated_at: Date | null
      updated_by: string | null
      is_paid: boolean
      landing_url: string | null
      name: string
      franchise_id: string | null
      teacher_id: string | null
    }, ExtArgs["result"]["lecture"]>
    composites: {}
  }

  type lectureGetPayload<S extends boolean | null | undefined | lectureDefaultArgs> = $Result.GetResult<Prisma.$lecturePayload, S>

  type lectureCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<lectureFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LectureCountAggregateInputType | true
    }

  export interface lectureDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['lecture'], meta: { name: 'lecture' } }
    /**
     * Find zero or one Lecture that matches the filter.
     * @param {lectureFindUniqueArgs} args - Arguments to find a Lecture
     * @example
     * // Get one Lecture
     * const lecture = await prisma.lecture.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends lectureFindUniqueArgs>(args: SelectSubset<T, lectureFindUniqueArgs<ExtArgs>>): Prisma__lectureClient<$Result.GetResult<Prisma.$lecturePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Lecture that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {lectureFindUniqueOrThrowArgs} args - Arguments to find a Lecture
     * @example
     * // Get one Lecture
     * const lecture = await prisma.lecture.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends lectureFindUniqueOrThrowArgs>(args: SelectSubset<T, lectureFindUniqueOrThrowArgs<ExtArgs>>): Prisma__lectureClient<$Result.GetResult<Prisma.$lecturePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Lecture that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {lectureFindFirstArgs} args - Arguments to find a Lecture
     * @example
     * // Get one Lecture
     * const lecture = await prisma.lecture.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends lectureFindFirstArgs>(args?: SelectSubset<T, lectureFindFirstArgs<ExtArgs>>): Prisma__lectureClient<$Result.GetResult<Prisma.$lecturePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Lecture that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {lectureFindFirstOrThrowArgs} args - Arguments to find a Lecture
     * @example
     * // Get one Lecture
     * const lecture = await prisma.lecture.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends lectureFindFirstOrThrowArgs>(args?: SelectSubset<T, lectureFindFirstOrThrowArgs<ExtArgs>>): Prisma__lectureClient<$Result.GetResult<Prisma.$lecturePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Lectures that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {lectureFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Lectures
     * const lectures = await prisma.lecture.findMany()
     * 
     * // Get first 10 Lectures
     * const lectures = await prisma.lecture.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const lectureWithIdOnly = await prisma.lecture.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends lectureFindManyArgs>(args?: SelectSubset<T, lectureFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$lecturePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Lecture.
     * @param {lectureCreateArgs} args - Arguments to create a Lecture.
     * @example
     * // Create one Lecture
     * const Lecture = await prisma.lecture.create({
     *   data: {
     *     // ... data to create a Lecture
     *   }
     * })
     * 
     */
    create<T extends lectureCreateArgs>(args: SelectSubset<T, lectureCreateArgs<ExtArgs>>): Prisma__lectureClient<$Result.GetResult<Prisma.$lecturePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Lectures.
     * @param {lectureCreateManyArgs} args - Arguments to create many Lectures.
     * @example
     * // Create many Lectures
     * const lecture = await prisma.lecture.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends lectureCreateManyArgs>(args?: SelectSubset<T, lectureCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Lecture.
     * @param {lectureDeleteArgs} args - Arguments to delete one Lecture.
     * @example
     * // Delete one Lecture
     * const Lecture = await prisma.lecture.delete({
     *   where: {
     *     // ... filter to delete one Lecture
     *   }
     * })
     * 
     */
    delete<T extends lectureDeleteArgs>(args: SelectSubset<T, lectureDeleteArgs<ExtArgs>>): Prisma__lectureClient<$Result.GetResult<Prisma.$lecturePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Lecture.
     * @param {lectureUpdateArgs} args - Arguments to update one Lecture.
     * @example
     * // Update one Lecture
     * const lecture = await prisma.lecture.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends lectureUpdateArgs>(args: SelectSubset<T, lectureUpdateArgs<ExtArgs>>): Prisma__lectureClient<$Result.GetResult<Prisma.$lecturePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Lectures.
     * @param {lectureDeleteManyArgs} args - Arguments to filter Lectures to delete.
     * @example
     * // Delete a few Lectures
     * const { count } = await prisma.lecture.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends lectureDeleteManyArgs>(args?: SelectSubset<T, lectureDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Lectures.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {lectureUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Lectures
     * const lecture = await prisma.lecture.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends lectureUpdateManyArgs>(args: SelectSubset<T, lectureUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Lecture.
     * @param {lectureUpsertArgs} args - Arguments to update or create a Lecture.
     * @example
     * // Update or create a Lecture
     * const lecture = await prisma.lecture.upsert({
     *   create: {
     *     // ... data to create a Lecture
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Lecture we want to update
     *   }
     * })
     */
    upsert<T extends lectureUpsertArgs>(args: SelectSubset<T, lectureUpsertArgs<ExtArgs>>): Prisma__lectureClient<$Result.GetResult<Prisma.$lecturePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Lectures.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {lectureCountArgs} args - Arguments to filter Lectures to count.
     * @example
     * // Count the number of Lectures
     * const count = await prisma.lecture.count({
     *   where: {
     *     // ... the filter for the Lectures we want to count
     *   }
     * })
    **/
    count<T extends lectureCountArgs>(
      args?: Subset<T, lectureCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LectureCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Lecture.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LectureAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LectureAggregateArgs>(args: Subset<T, LectureAggregateArgs>): Prisma.PrismaPromise<GetLectureAggregateType<T>>

    /**
     * Group by Lecture.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {lectureGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends lectureGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: lectureGroupByArgs['orderBy'] }
        : { orderBy?: lectureGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, lectureGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLectureGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the lecture model
   */
  readonly fields: lectureFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for lecture.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__lectureClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    teacher<T extends lecture$teacherArgs<ExtArgs> = {}>(args?: Subset<T, lecture$teacherArgs<ExtArgs>>): Prisma__teacherClient<$Result.GetResult<Prisma.$teacherPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    franchise<T extends lecture$franchiseArgs<ExtArgs> = {}>(args?: Subset<T, lecture$franchiseArgs<ExtArgs>>): Prisma__franchiseClient<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    tracking<T extends lecture$trackingArgs<ExtArgs> = {}>(args?: Subset<T, lecture$trackingArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$trackingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tracking_history<T extends lecture$tracking_historyArgs<ExtArgs> = {}>(args?: Subset<T, lecture$tracking_historyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$tracking_historyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the lecture model
   */
  interface lectureFieldRefs {
    readonly id: FieldRef<"lecture", 'String'>
    readonly created_at: FieldRef<"lecture", 'DateTime'>
    readonly created_by: FieldRef<"lecture", 'String'>
    readonly updated_at: FieldRef<"lecture", 'DateTime'>
    readonly updated_by: FieldRef<"lecture", 'String'>
    readonly is_paid: FieldRef<"lecture", 'Boolean'>
    readonly landing_url: FieldRef<"lecture", 'String'>
    readonly name: FieldRef<"lecture", 'String'>
    readonly franchise_id: FieldRef<"lecture", 'String'>
    readonly teacher_id: FieldRef<"lecture", 'String'>
  }
    

  // Custom InputTypes
  /**
   * lecture findUnique
   */
  export type lectureFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lecture
     */
    select?: lectureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the lecture
     */
    omit?: lectureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: lectureInclude<ExtArgs> | null
    /**
     * Filter, which lecture to fetch.
     */
    where: lectureWhereUniqueInput
  }

  /**
   * lecture findUniqueOrThrow
   */
  export type lectureFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lecture
     */
    select?: lectureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the lecture
     */
    omit?: lectureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: lectureInclude<ExtArgs> | null
    /**
     * Filter, which lecture to fetch.
     */
    where: lectureWhereUniqueInput
  }

  /**
   * lecture findFirst
   */
  export type lectureFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lecture
     */
    select?: lectureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the lecture
     */
    omit?: lectureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: lectureInclude<ExtArgs> | null
    /**
     * Filter, which lecture to fetch.
     */
    where?: lectureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of lectures to fetch.
     */
    orderBy?: lectureOrderByWithRelationInput | lectureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for lectures.
     */
    cursor?: lectureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` lectures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` lectures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of lectures.
     */
    distinct?: LectureScalarFieldEnum | LectureScalarFieldEnum[]
  }

  /**
   * lecture findFirstOrThrow
   */
  export type lectureFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lecture
     */
    select?: lectureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the lecture
     */
    omit?: lectureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: lectureInclude<ExtArgs> | null
    /**
     * Filter, which lecture to fetch.
     */
    where?: lectureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of lectures to fetch.
     */
    orderBy?: lectureOrderByWithRelationInput | lectureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for lectures.
     */
    cursor?: lectureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` lectures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` lectures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of lectures.
     */
    distinct?: LectureScalarFieldEnum | LectureScalarFieldEnum[]
  }

  /**
   * lecture findMany
   */
  export type lectureFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lecture
     */
    select?: lectureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the lecture
     */
    omit?: lectureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: lectureInclude<ExtArgs> | null
    /**
     * Filter, which lectures to fetch.
     */
    where?: lectureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of lectures to fetch.
     */
    orderBy?: lectureOrderByWithRelationInput | lectureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing lectures.
     */
    cursor?: lectureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` lectures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` lectures.
     */
    skip?: number
    distinct?: LectureScalarFieldEnum | LectureScalarFieldEnum[]
  }

  /**
   * lecture create
   */
  export type lectureCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lecture
     */
    select?: lectureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the lecture
     */
    omit?: lectureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: lectureInclude<ExtArgs> | null
    /**
     * The data needed to create a lecture.
     */
    data: XOR<lectureCreateInput, lectureUncheckedCreateInput>
  }

  /**
   * lecture createMany
   */
  export type lectureCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many lectures.
     */
    data: lectureCreateManyInput | lectureCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * lecture update
   */
  export type lectureUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lecture
     */
    select?: lectureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the lecture
     */
    omit?: lectureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: lectureInclude<ExtArgs> | null
    /**
     * The data needed to update a lecture.
     */
    data: XOR<lectureUpdateInput, lectureUncheckedUpdateInput>
    /**
     * Choose, which lecture to update.
     */
    where: lectureWhereUniqueInput
  }

  /**
   * lecture updateMany
   */
  export type lectureUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update lectures.
     */
    data: XOR<lectureUpdateManyMutationInput, lectureUncheckedUpdateManyInput>
    /**
     * Filter which lectures to update
     */
    where?: lectureWhereInput
    /**
     * Limit how many lectures to update.
     */
    limit?: number
  }

  /**
   * lecture upsert
   */
  export type lectureUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lecture
     */
    select?: lectureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the lecture
     */
    omit?: lectureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: lectureInclude<ExtArgs> | null
    /**
     * The filter to search for the lecture to update in case it exists.
     */
    where: lectureWhereUniqueInput
    /**
     * In case the lecture found by the `where` argument doesn't exist, create a new lecture with this data.
     */
    create: XOR<lectureCreateInput, lectureUncheckedCreateInput>
    /**
     * In case the lecture was found with the provided `where` argument, update it with this data.
     */
    update: XOR<lectureUpdateInput, lectureUncheckedUpdateInput>
  }

  /**
   * lecture delete
   */
  export type lectureDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lecture
     */
    select?: lectureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the lecture
     */
    omit?: lectureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: lectureInclude<ExtArgs> | null
    /**
     * Filter which lecture to delete.
     */
    where: lectureWhereUniqueInput
  }

  /**
   * lecture deleteMany
   */
  export type lectureDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which lectures to delete
     */
    where?: lectureWhereInput
    /**
     * Limit how many lectures to delete.
     */
    limit?: number
  }

  /**
   * lecture.teacher
   */
  export type lecture$teacherArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the teacher
     */
    select?: teacherSelect<ExtArgs> | null
    /**
     * Omit specific fields from the teacher
     */
    omit?: teacherOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: teacherInclude<ExtArgs> | null
    where?: teacherWhereInput
  }

  /**
   * lecture.franchise
   */
  export type lecture$franchiseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    where?: franchiseWhereInput
  }

  /**
   * lecture.tracking
   */
  export type lecture$trackingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking
     */
    select?: trackingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking
     */
    omit?: trackingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trackingInclude<ExtArgs> | null
    where?: trackingWhereInput
    orderBy?: trackingOrderByWithRelationInput | trackingOrderByWithRelationInput[]
    cursor?: trackingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TrackingScalarFieldEnum | TrackingScalarFieldEnum[]
  }

  /**
   * lecture.tracking_history
   */
  export type lecture$tracking_historyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking_history
     */
    select?: tracking_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking_history
     */
    omit?: tracking_historyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tracking_historyInclude<ExtArgs> | null
    where?: tracking_historyWhereInput
    orderBy?: tracking_historyOrderByWithRelationInput | tracking_historyOrderByWithRelationInput[]
    cursor?: tracking_historyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Tracking_historyScalarFieldEnum | Tracking_historyScalarFieldEnum[]
  }

  /**
   * lecture without action
   */
  export type lectureDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lecture
     */
    select?: lectureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the lecture
     */
    omit?: lectureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: lectureInclude<ExtArgs> | null
  }


  /**
   * Model medium
   */

  export type AggregateMedium = {
    _count: MediumCountAggregateOutputType | null
    _min: MediumMinAggregateOutputType | null
    _max: MediumMaxAggregateOutputType | null
  }

  export type MediumMinAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    name: string | null
    franchise_id: string | null
  }

  export type MediumMaxAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    name: string | null
    franchise_id: string | null
  }

  export type MediumCountAggregateOutputType = {
    id: number
    created_at: number
    created_by: number
    updated_at: number
    updated_by: number
    name: number
    franchise_id: number
    _all: number
  }


  export type MediumMinAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    name?: true
    franchise_id?: true
  }

  export type MediumMaxAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    name?: true
    franchise_id?: true
  }

  export type MediumCountAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    name?: true
    franchise_id?: true
    _all?: true
  }

  export type MediumAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which medium to aggregate.
     */
    where?: mediumWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of mediums to fetch.
     */
    orderBy?: mediumOrderByWithRelationInput | mediumOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: mediumWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` mediums from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` mediums.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned mediums
    **/
    _count?: true | MediumCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MediumMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MediumMaxAggregateInputType
  }

  export type GetMediumAggregateType<T extends MediumAggregateArgs> = {
        [P in keyof T & keyof AggregateMedium]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMedium[P]>
      : GetScalarType<T[P], AggregateMedium[P]>
  }




  export type mediumGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: mediumWhereInput
    orderBy?: mediumOrderByWithAggregationInput | mediumOrderByWithAggregationInput[]
    by: MediumScalarFieldEnum[] | MediumScalarFieldEnum
    having?: mediumScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MediumCountAggregateInputType | true
    _min?: MediumMinAggregateInputType
    _max?: MediumMaxAggregateInputType
  }

  export type MediumGroupByOutputType = {
    id: string
    created_at: Date
    created_by: string
    updated_at: Date | null
    updated_by: string | null
    name: string
    franchise_id: string | null
    _count: MediumCountAggregateOutputType | null
    _min: MediumMinAggregateOutputType | null
    _max: MediumMaxAggregateOutputType | null
  }

  type GetMediumGroupByPayload<T extends mediumGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MediumGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MediumGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MediumGroupByOutputType[P]>
            : GetScalarType<T[P], MediumGroupByOutputType[P]>
        }
      >
    >


  export type mediumSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    name?: boolean
    franchise_id?: boolean
    franchise?: boolean | medium$franchiseArgs<ExtArgs>
    tracking?: boolean | medium$trackingArgs<ExtArgs>
    tracking_history?: boolean | medium$tracking_historyArgs<ExtArgs>
    _count?: boolean | MediumCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["medium"]>



  export type mediumSelectScalar = {
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    name?: boolean
    franchise_id?: boolean
  }

  export type mediumOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "created_at" | "created_by" | "updated_at" | "updated_by" | "name" | "franchise_id", ExtArgs["result"]["medium"]>
  export type mediumInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | medium$franchiseArgs<ExtArgs>
    tracking?: boolean | medium$trackingArgs<ExtArgs>
    tracking_history?: boolean | medium$tracking_historyArgs<ExtArgs>
    _count?: boolean | MediumCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $mediumPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "medium"
    objects: {
      franchise: Prisma.$franchisePayload<ExtArgs> | null
      tracking: Prisma.$trackingPayload<ExtArgs>[]
      tracking_history: Prisma.$tracking_historyPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      created_at: Date
      created_by: string
      updated_at: Date | null
      updated_by: string | null
      name: string
      franchise_id: string | null
    }, ExtArgs["result"]["medium"]>
    composites: {}
  }

  type mediumGetPayload<S extends boolean | null | undefined | mediumDefaultArgs> = $Result.GetResult<Prisma.$mediumPayload, S>

  type mediumCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<mediumFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MediumCountAggregateInputType | true
    }

  export interface mediumDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['medium'], meta: { name: 'medium' } }
    /**
     * Find zero or one Medium that matches the filter.
     * @param {mediumFindUniqueArgs} args - Arguments to find a Medium
     * @example
     * // Get one Medium
     * const medium = await prisma.medium.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends mediumFindUniqueArgs>(args: SelectSubset<T, mediumFindUniqueArgs<ExtArgs>>): Prisma__mediumClient<$Result.GetResult<Prisma.$mediumPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Medium that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {mediumFindUniqueOrThrowArgs} args - Arguments to find a Medium
     * @example
     * // Get one Medium
     * const medium = await prisma.medium.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends mediumFindUniqueOrThrowArgs>(args: SelectSubset<T, mediumFindUniqueOrThrowArgs<ExtArgs>>): Prisma__mediumClient<$Result.GetResult<Prisma.$mediumPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Medium that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {mediumFindFirstArgs} args - Arguments to find a Medium
     * @example
     * // Get one Medium
     * const medium = await prisma.medium.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends mediumFindFirstArgs>(args?: SelectSubset<T, mediumFindFirstArgs<ExtArgs>>): Prisma__mediumClient<$Result.GetResult<Prisma.$mediumPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Medium that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {mediumFindFirstOrThrowArgs} args - Arguments to find a Medium
     * @example
     * // Get one Medium
     * const medium = await prisma.medium.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends mediumFindFirstOrThrowArgs>(args?: SelectSubset<T, mediumFindFirstOrThrowArgs<ExtArgs>>): Prisma__mediumClient<$Result.GetResult<Prisma.$mediumPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Mediums that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {mediumFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Mediums
     * const mediums = await prisma.medium.findMany()
     * 
     * // Get first 10 Mediums
     * const mediums = await prisma.medium.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const mediumWithIdOnly = await prisma.medium.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends mediumFindManyArgs>(args?: SelectSubset<T, mediumFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$mediumPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Medium.
     * @param {mediumCreateArgs} args - Arguments to create a Medium.
     * @example
     * // Create one Medium
     * const Medium = await prisma.medium.create({
     *   data: {
     *     // ... data to create a Medium
     *   }
     * })
     * 
     */
    create<T extends mediumCreateArgs>(args: SelectSubset<T, mediumCreateArgs<ExtArgs>>): Prisma__mediumClient<$Result.GetResult<Prisma.$mediumPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Mediums.
     * @param {mediumCreateManyArgs} args - Arguments to create many Mediums.
     * @example
     * // Create many Mediums
     * const medium = await prisma.medium.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends mediumCreateManyArgs>(args?: SelectSubset<T, mediumCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Medium.
     * @param {mediumDeleteArgs} args - Arguments to delete one Medium.
     * @example
     * // Delete one Medium
     * const Medium = await prisma.medium.delete({
     *   where: {
     *     // ... filter to delete one Medium
     *   }
     * })
     * 
     */
    delete<T extends mediumDeleteArgs>(args: SelectSubset<T, mediumDeleteArgs<ExtArgs>>): Prisma__mediumClient<$Result.GetResult<Prisma.$mediumPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Medium.
     * @param {mediumUpdateArgs} args - Arguments to update one Medium.
     * @example
     * // Update one Medium
     * const medium = await prisma.medium.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends mediumUpdateArgs>(args: SelectSubset<T, mediumUpdateArgs<ExtArgs>>): Prisma__mediumClient<$Result.GetResult<Prisma.$mediumPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Mediums.
     * @param {mediumDeleteManyArgs} args - Arguments to filter Mediums to delete.
     * @example
     * // Delete a few Mediums
     * const { count } = await prisma.medium.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends mediumDeleteManyArgs>(args?: SelectSubset<T, mediumDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Mediums.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {mediumUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Mediums
     * const medium = await prisma.medium.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends mediumUpdateManyArgs>(args: SelectSubset<T, mediumUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Medium.
     * @param {mediumUpsertArgs} args - Arguments to update or create a Medium.
     * @example
     * // Update or create a Medium
     * const medium = await prisma.medium.upsert({
     *   create: {
     *     // ... data to create a Medium
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Medium we want to update
     *   }
     * })
     */
    upsert<T extends mediumUpsertArgs>(args: SelectSubset<T, mediumUpsertArgs<ExtArgs>>): Prisma__mediumClient<$Result.GetResult<Prisma.$mediumPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Mediums.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {mediumCountArgs} args - Arguments to filter Mediums to count.
     * @example
     * // Count the number of Mediums
     * const count = await prisma.medium.count({
     *   where: {
     *     // ... the filter for the Mediums we want to count
     *   }
     * })
    **/
    count<T extends mediumCountArgs>(
      args?: Subset<T, mediumCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MediumCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Medium.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediumAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MediumAggregateArgs>(args: Subset<T, MediumAggregateArgs>): Prisma.PrismaPromise<GetMediumAggregateType<T>>

    /**
     * Group by Medium.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {mediumGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends mediumGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: mediumGroupByArgs['orderBy'] }
        : { orderBy?: mediumGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, mediumGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMediumGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the medium model
   */
  readonly fields: mediumFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for medium.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__mediumClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    franchise<T extends medium$franchiseArgs<ExtArgs> = {}>(args?: Subset<T, medium$franchiseArgs<ExtArgs>>): Prisma__franchiseClient<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    tracking<T extends medium$trackingArgs<ExtArgs> = {}>(args?: Subset<T, medium$trackingArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$trackingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tracking_history<T extends medium$tracking_historyArgs<ExtArgs> = {}>(args?: Subset<T, medium$tracking_historyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$tracking_historyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the medium model
   */
  interface mediumFieldRefs {
    readonly id: FieldRef<"medium", 'String'>
    readonly created_at: FieldRef<"medium", 'DateTime'>
    readonly created_by: FieldRef<"medium", 'String'>
    readonly updated_at: FieldRef<"medium", 'DateTime'>
    readonly updated_by: FieldRef<"medium", 'String'>
    readonly name: FieldRef<"medium", 'String'>
    readonly franchise_id: FieldRef<"medium", 'String'>
  }
    

  // Custom InputTypes
  /**
   * medium findUnique
   */
  export type mediumFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medium
     */
    select?: mediumSelect<ExtArgs> | null
    /**
     * Omit specific fields from the medium
     */
    omit?: mediumOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: mediumInclude<ExtArgs> | null
    /**
     * Filter, which medium to fetch.
     */
    where: mediumWhereUniqueInput
  }

  /**
   * medium findUniqueOrThrow
   */
  export type mediumFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medium
     */
    select?: mediumSelect<ExtArgs> | null
    /**
     * Omit specific fields from the medium
     */
    omit?: mediumOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: mediumInclude<ExtArgs> | null
    /**
     * Filter, which medium to fetch.
     */
    where: mediumWhereUniqueInput
  }

  /**
   * medium findFirst
   */
  export type mediumFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medium
     */
    select?: mediumSelect<ExtArgs> | null
    /**
     * Omit specific fields from the medium
     */
    omit?: mediumOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: mediumInclude<ExtArgs> | null
    /**
     * Filter, which medium to fetch.
     */
    where?: mediumWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of mediums to fetch.
     */
    orderBy?: mediumOrderByWithRelationInput | mediumOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for mediums.
     */
    cursor?: mediumWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` mediums from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` mediums.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of mediums.
     */
    distinct?: MediumScalarFieldEnum | MediumScalarFieldEnum[]
  }

  /**
   * medium findFirstOrThrow
   */
  export type mediumFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medium
     */
    select?: mediumSelect<ExtArgs> | null
    /**
     * Omit specific fields from the medium
     */
    omit?: mediumOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: mediumInclude<ExtArgs> | null
    /**
     * Filter, which medium to fetch.
     */
    where?: mediumWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of mediums to fetch.
     */
    orderBy?: mediumOrderByWithRelationInput | mediumOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for mediums.
     */
    cursor?: mediumWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` mediums from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` mediums.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of mediums.
     */
    distinct?: MediumScalarFieldEnum | MediumScalarFieldEnum[]
  }

  /**
   * medium findMany
   */
  export type mediumFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medium
     */
    select?: mediumSelect<ExtArgs> | null
    /**
     * Omit specific fields from the medium
     */
    omit?: mediumOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: mediumInclude<ExtArgs> | null
    /**
     * Filter, which mediums to fetch.
     */
    where?: mediumWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of mediums to fetch.
     */
    orderBy?: mediumOrderByWithRelationInput | mediumOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing mediums.
     */
    cursor?: mediumWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` mediums from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` mediums.
     */
    skip?: number
    distinct?: MediumScalarFieldEnum | MediumScalarFieldEnum[]
  }

  /**
   * medium create
   */
  export type mediumCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medium
     */
    select?: mediumSelect<ExtArgs> | null
    /**
     * Omit specific fields from the medium
     */
    omit?: mediumOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: mediumInclude<ExtArgs> | null
    /**
     * The data needed to create a medium.
     */
    data: XOR<mediumCreateInput, mediumUncheckedCreateInput>
  }

  /**
   * medium createMany
   */
  export type mediumCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many mediums.
     */
    data: mediumCreateManyInput | mediumCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * medium update
   */
  export type mediumUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medium
     */
    select?: mediumSelect<ExtArgs> | null
    /**
     * Omit specific fields from the medium
     */
    omit?: mediumOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: mediumInclude<ExtArgs> | null
    /**
     * The data needed to update a medium.
     */
    data: XOR<mediumUpdateInput, mediumUncheckedUpdateInput>
    /**
     * Choose, which medium to update.
     */
    where: mediumWhereUniqueInput
  }

  /**
   * medium updateMany
   */
  export type mediumUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update mediums.
     */
    data: XOR<mediumUpdateManyMutationInput, mediumUncheckedUpdateManyInput>
    /**
     * Filter which mediums to update
     */
    where?: mediumWhereInput
    /**
     * Limit how many mediums to update.
     */
    limit?: number
  }

  /**
   * medium upsert
   */
  export type mediumUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medium
     */
    select?: mediumSelect<ExtArgs> | null
    /**
     * Omit specific fields from the medium
     */
    omit?: mediumOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: mediumInclude<ExtArgs> | null
    /**
     * The filter to search for the medium to update in case it exists.
     */
    where: mediumWhereUniqueInput
    /**
     * In case the medium found by the `where` argument doesn't exist, create a new medium with this data.
     */
    create: XOR<mediumCreateInput, mediumUncheckedCreateInput>
    /**
     * In case the medium was found with the provided `where` argument, update it with this data.
     */
    update: XOR<mediumUpdateInput, mediumUncheckedUpdateInput>
  }

  /**
   * medium delete
   */
  export type mediumDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medium
     */
    select?: mediumSelect<ExtArgs> | null
    /**
     * Omit specific fields from the medium
     */
    omit?: mediumOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: mediumInclude<ExtArgs> | null
    /**
     * Filter which medium to delete.
     */
    where: mediumWhereUniqueInput
  }

  /**
   * medium deleteMany
   */
  export type mediumDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which mediums to delete
     */
    where?: mediumWhereInput
    /**
     * Limit how many mediums to delete.
     */
    limit?: number
  }

  /**
   * medium.franchise
   */
  export type medium$franchiseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    where?: franchiseWhereInput
  }

  /**
   * medium.tracking
   */
  export type medium$trackingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking
     */
    select?: trackingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking
     */
    omit?: trackingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trackingInclude<ExtArgs> | null
    where?: trackingWhereInput
    orderBy?: trackingOrderByWithRelationInput | trackingOrderByWithRelationInput[]
    cursor?: trackingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TrackingScalarFieldEnum | TrackingScalarFieldEnum[]
  }

  /**
   * medium.tracking_history
   */
  export type medium$tracking_historyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking_history
     */
    select?: tracking_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking_history
     */
    omit?: tracking_historyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tracking_historyInclude<ExtArgs> | null
    where?: tracking_historyWhereInput
    orderBy?: tracking_historyOrderByWithRelationInput | tracking_historyOrderByWithRelationInput[]
    cursor?: tracking_historyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Tracking_historyScalarFieldEnum | Tracking_historyScalarFieldEnum[]
  }

  /**
   * medium without action
   */
  export type mediumDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medium
     */
    select?: mediumSelect<ExtArgs> | null
    /**
     * Omit specific fields from the medium
     */
    omit?: mediumOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: mediumInclude<ExtArgs> | null
  }


  /**
   * Model member
   */

  export type AggregateMember = {
    _count: MemberCountAggregateOutputType | null
    _min: MemberMinAggregateOutputType | null
    _max: MemberMaxAggregateOutputType | null
  }

  export type MemberMinAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    billing_phone: string | null
    first_name: string | null
    franchise_id: string | null
  }

  export type MemberMaxAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    billing_phone: string | null
    first_name: string | null
    franchise_id: string | null
  }

  export type MemberCountAggregateOutputType = {
    id: number
    created_at: number
    created_by: number
    updated_at: number
    updated_by: number
    billing_phone: number
    first_name: number
    franchise_id: number
    _all: number
  }


  export type MemberMinAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    billing_phone?: true
    first_name?: true
    franchise_id?: true
  }

  export type MemberMaxAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    billing_phone?: true
    first_name?: true
    franchise_id?: true
  }

  export type MemberCountAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    billing_phone?: true
    first_name?: true
    franchise_id?: true
    _all?: true
  }

  export type MemberAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which member to aggregate.
     */
    where?: memberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of members to fetch.
     */
    orderBy?: memberOrderByWithRelationInput | memberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: memberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` members from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` members.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned members
    **/
    _count?: true | MemberCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MemberMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MemberMaxAggregateInputType
  }

  export type GetMemberAggregateType<T extends MemberAggregateArgs> = {
        [P in keyof T & keyof AggregateMember]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMember[P]>
      : GetScalarType<T[P], AggregateMember[P]>
  }




  export type memberGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: memberWhereInput
    orderBy?: memberOrderByWithAggregationInput | memberOrderByWithAggregationInput[]
    by: MemberScalarFieldEnum[] | MemberScalarFieldEnum
    having?: memberScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MemberCountAggregateInputType | true
    _min?: MemberMinAggregateInputType
    _max?: MemberMaxAggregateInputType
  }

  export type MemberGroupByOutputType = {
    id: string
    created_at: Date
    created_by: string
    updated_at: Date | null
    updated_by: string | null
    billing_phone: string | null
    first_name: string | null
    franchise_id: string | null
    _count: MemberCountAggregateOutputType | null
    _min: MemberMinAggregateOutputType | null
    _max: MemberMaxAggregateOutputType | null
  }

  type GetMemberGroupByPayload<T extends memberGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MemberGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MemberGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MemberGroupByOutputType[P]>
            : GetScalarType<T[P], MemberGroupByOutputType[P]>
        }
      >
    >


  export type memberSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    billing_phone?: boolean
    first_name?: boolean
    franchise_id?: boolean
    franchise?: boolean | member$franchiseArgs<ExtArgs>
    tracking_history?: boolean | member$tracking_historyArgs<ExtArgs>
    _count?: boolean | MemberCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["member"]>



  export type memberSelectScalar = {
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    billing_phone?: boolean
    first_name?: boolean
    franchise_id?: boolean
  }

  export type memberOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "created_at" | "created_by" | "updated_at" | "updated_by" | "billing_phone" | "first_name" | "franchise_id", ExtArgs["result"]["member"]>
  export type memberInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | member$franchiseArgs<ExtArgs>
    tracking_history?: boolean | member$tracking_historyArgs<ExtArgs>
    _count?: boolean | MemberCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $memberPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "member"
    objects: {
      franchise: Prisma.$franchisePayload<ExtArgs> | null
      tracking_history: Prisma.$tracking_historyPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      created_at: Date
      created_by: string
      updated_at: Date | null
      updated_by: string | null
      billing_phone: string | null
      first_name: string | null
      franchise_id: string | null
    }, ExtArgs["result"]["member"]>
    composites: {}
  }

  type memberGetPayload<S extends boolean | null | undefined | memberDefaultArgs> = $Result.GetResult<Prisma.$memberPayload, S>

  type memberCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<memberFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MemberCountAggregateInputType | true
    }

  export interface memberDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['member'], meta: { name: 'member' } }
    /**
     * Find zero or one Member that matches the filter.
     * @param {memberFindUniqueArgs} args - Arguments to find a Member
     * @example
     * // Get one Member
     * const member = await prisma.member.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends memberFindUniqueArgs>(args: SelectSubset<T, memberFindUniqueArgs<ExtArgs>>): Prisma__memberClient<$Result.GetResult<Prisma.$memberPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Member that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {memberFindUniqueOrThrowArgs} args - Arguments to find a Member
     * @example
     * // Get one Member
     * const member = await prisma.member.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends memberFindUniqueOrThrowArgs>(args: SelectSubset<T, memberFindUniqueOrThrowArgs<ExtArgs>>): Prisma__memberClient<$Result.GetResult<Prisma.$memberPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Member that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {memberFindFirstArgs} args - Arguments to find a Member
     * @example
     * // Get one Member
     * const member = await prisma.member.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends memberFindFirstArgs>(args?: SelectSubset<T, memberFindFirstArgs<ExtArgs>>): Prisma__memberClient<$Result.GetResult<Prisma.$memberPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Member that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {memberFindFirstOrThrowArgs} args - Arguments to find a Member
     * @example
     * // Get one Member
     * const member = await prisma.member.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends memberFindFirstOrThrowArgs>(args?: SelectSubset<T, memberFindFirstOrThrowArgs<ExtArgs>>): Prisma__memberClient<$Result.GetResult<Prisma.$memberPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Members that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {memberFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Members
     * const members = await prisma.member.findMany()
     * 
     * // Get first 10 Members
     * const members = await prisma.member.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const memberWithIdOnly = await prisma.member.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends memberFindManyArgs>(args?: SelectSubset<T, memberFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$memberPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Member.
     * @param {memberCreateArgs} args - Arguments to create a Member.
     * @example
     * // Create one Member
     * const Member = await prisma.member.create({
     *   data: {
     *     // ... data to create a Member
     *   }
     * })
     * 
     */
    create<T extends memberCreateArgs>(args: SelectSubset<T, memberCreateArgs<ExtArgs>>): Prisma__memberClient<$Result.GetResult<Prisma.$memberPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Members.
     * @param {memberCreateManyArgs} args - Arguments to create many Members.
     * @example
     * // Create many Members
     * const member = await prisma.member.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends memberCreateManyArgs>(args?: SelectSubset<T, memberCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Member.
     * @param {memberDeleteArgs} args - Arguments to delete one Member.
     * @example
     * // Delete one Member
     * const Member = await prisma.member.delete({
     *   where: {
     *     // ... filter to delete one Member
     *   }
     * })
     * 
     */
    delete<T extends memberDeleteArgs>(args: SelectSubset<T, memberDeleteArgs<ExtArgs>>): Prisma__memberClient<$Result.GetResult<Prisma.$memberPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Member.
     * @param {memberUpdateArgs} args - Arguments to update one Member.
     * @example
     * // Update one Member
     * const member = await prisma.member.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends memberUpdateArgs>(args: SelectSubset<T, memberUpdateArgs<ExtArgs>>): Prisma__memberClient<$Result.GetResult<Prisma.$memberPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Members.
     * @param {memberDeleteManyArgs} args - Arguments to filter Members to delete.
     * @example
     * // Delete a few Members
     * const { count } = await prisma.member.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends memberDeleteManyArgs>(args?: SelectSubset<T, memberDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Members.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {memberUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Members
     * const member = await prisma.member.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends memberUpdateManyArgs>(args: SelectSubset<T, memberUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Member.
     * @param {memberUpsertArgs} args - Arguments to update or create a Member.
     * @example
     * // Update or create a Member
     * const member = await prisma.member.upsert({
     *   create: {
     *     // ... data to create a Member
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Member we want to update
     *   }
     * })
     */
    upsert<T extends memberUpsertArgs>(args: SelectSubset<T, memberUpsertArgs<ExtArgs>>): Prisma__memberClient<$Result.GetResult<Prisma.$memberPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Members.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {memberCountArgs} args - Arguments to filter Members to count.
     * @example
     * // Count the number of Members
     * const count = await prisma.member.count({
     *   where: {
     *     // ... the filter for the Members we want to count
     *   }
     * })
    **/
    count<T extends memberCountArgs>(
      args?: Subset<T, memberCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MemberCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Member.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemberAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MemberAggregateArgs>(args: Subset<T, MemberAggregateArgs>): Prisma.PrismaPromise<GetMemberAggregateType<T>>

    /**
     * Group by Member.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {memberGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends memberGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: memberGroupByArgs['orderBy'] }
        : { orderBy?: memberGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, memberGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMemberGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the member model
   */
  readonly fields: memberFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for member.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__memberClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    franchise<T extends member$franchiseArgs<ExtArgs> = {}>(args?: Subset<T, member$franchiseArgs<ExtArgs>>): Prisma__franchiseClient<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    tracking_history<T extends member$tracking_historyArgs<ExtArgs> = {}>(args?: Subset<T, member$tracking_historyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$tracking_historyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the member model
   */
  interface memberFieldRefs {
    readonly id: FieldRef<"member", 'String'>
    readonly created_at: FieldRef<"member", 'DateTime'>
    readonly created_by: FieldRef<"member", 'String'>
    readonly updated_at: FieldRef<"member", 'DateTime'>
    readonly updated_by: FieldRef<"member", 'String'>
    readonly billing_phone: FieldRef<"member", 'String'>
    readonly first_name: FieldRef<"member", 'String'>
    readonly franchise_id: FieldRef<"member", 'String'>
  }
    

  // Custom InputTypes
  /**
   * member findUnique
   */
  export type memberFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the member
     */
    select?: memberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the member
     */
    omit?: memberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: memberInclude<ExtArgs> | null
    /**
     * Filter, which member to fetch.
     */
    where: memberWhereUniqueInput
  }

  /**
   * member findUniqueOrThrow
   */
  export type memberFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the member
     */
    select?: memberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the member
     */
    omit?: memberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: memberInclude<ExtArgs> | null
    /**
     * Filter, which member to fetch.
     */
    where: memberWhereUniqueInput
  }

  /**
   * member findFirst
   */
  export type memberFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the member
     */
    select?: memberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the member
     */
    omit?: memberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: memberInclude<ExtArgs> | null
    /**
     * Filter, which member to fetch.
     */
    where?: memberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of members to fetch.
     */
    orderBy?: memberOrderByWithRelationInput | memberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for members.
     */
    cursor?: memberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` members from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` members.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of members.
     */
    distinct?: MemberScalarFieldEnum | MemberScalarFieldEnum[]
  }

  /**
   * member findFirstOrThrow
   */
  export type memberFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the member
     */
    select?: memberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the member
     */
    omit?: memberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: memberInclude<ExtArgs> | null
    /**
     * Filter, which member to fetch.
     */
    where?: memberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of members to fetch.
     */
    orderBy?: memberOrderByWithRelationInput | memberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for members.
     */
    cursor?: memberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` members from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` members.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of members.
     */
    distinct?: MemberScalarFieldEnum | MemberScalarFieldEnum[]
  }

  /**
   * member findMany
   */
  export type memberFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the member
     */
    select?: memberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the member
     */
    omit?: memberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: memberInclude<ExtArgs> | null
    /**
     * Filter, which members to fetch.
     */
    where?: memberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of members to fetch.
     */
    orderBy?: memberOrderByWithRelationInput | memberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing members.
     */
    cursor?: memberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` members from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` members.
     */
    skip?: number
    distinct?: MemberScalarFieldEnum | MemberScalarFieldEnum[]
  }

  /**
   * member create
   */
  export type memberCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the member
     */
    select?: memberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the member
     */
    omit?: memberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: memberInclude<ExtArgs> | null
    /**
     * The data needed to create a member.
     */
    data: XOR<memberCreateInput, memberUncheckedCreateInput>
  }

  /**
   * member createMany
   */
  export type memberCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many members.
     */
    data: memberCreateManyInput | memberCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * member update
   */
  export type memberUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the member
     */
    select?: memberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the member
     */
    omit?: memberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: memberInclude<ExtArgs> | null
    /**
     * The data needed to update a member.
     */
    data: XOR<memberUpdateInput, memberUncheckedUpdateInput>
    /**
     * Choose, which member to update.
     */
    where: memberWhereUniqueInput
  }

  /**
   * member updateMany
   */
  export type memberUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update members.
     */
    data: XOR<memberUpdateManyMutationInput, memberUncheckedUpdateManyInput>
    /**
     * Filter which members to update
     */
    where?: memberWhereInput
    /**
     * Limit how many members to update.
     */
    limit?: number
  }

  /**
   * member upsert
   */
  export type memberUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the member
     */
    select?: memberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the member
     */
    omit?: memberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: memberInclude<ExtArgs> | null
    /**
     * The filter to search for the member to update in case it exists.
     */
    where: memberWhereUniqueInput
    /**
     * In case the member found by the `where` argument doesn't exist, create a new member with this data.
     */
    create: XOR<memberCreateInput, memberUncheckedCreateInput>
    /**
     * In case the member was found with the provided `where` argument, update it with this data.
     */
    update: XOR<memberUpdateInput, memberUncheckedUpdateInput>
  }

  /**
   * member delete
   */
  export type memberDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the member
     */
    select?: memberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the member
     */
    omit?: memberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: memberInclude<ExtArgs> | null
    /**
     * Filter which member to delete.
     */
    where: memberWhereUniqueInput
  }

  /**
   * member deleteMany
   */
  export type memberDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which members to delete
     */
    where?: memberWhereInput
    /**
     * Limit how many members to delete.
     */
    limit?: number
  }

  /**
   * member.franchise
   */
  export type member$franchiseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    where?: franchiseWhereInput
  }

  /**
   * member.tracking_history
   */
  export type member$tracking_historyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking_history
     */
    select?: tracking_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking_history
     */
    omit?: tracking_historyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tracking_historyInclude<ExtArgs> | null
    where?: tracking_historyWhereInput
    orderBy?: tracking_historyOrderByWithRelationInput | tracking_historyOrderByWithRelationInput[]
    cursor?: tracking_historyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Tracking_historyScalarFieldEnum | Tracking_historyScalarFieldEnum[]
  }

  /**
   * member without action
   */
  export type memberDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the member
     */
    select?: memberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the member
     */
    omit?: memberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: memberInclude<ExtArgs> | null
  }


  /**
   * Model merchant
   */

  export type AggregateMerchant = {
    _count: MerchantCountAggregateOutputType | null
    _min: MerchantMinAggregateOutputType | null
    _max: MerchantMaxAggregateOutputType | null
  }

  export type MerchantMinAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    name: string | null
    franchise_id: string | null
  }

  export type MerchantMaxAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    name: string | null
    franchise_id: string | null
  }

  export type MerchantCountAggregateOutputType = {
    id: number
    created_at: number
    created_by: number
    updated_at: number
    updated_by: number
    name: number
    franchise_id: number
    _all: number
  }


  export type MerchantMinAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    name?: true
    franchise_id?: true
  }

  export type MerchantMaxAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    name?: true
    franchise_id?: true
  }

  export type MerchantCountAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    name?: true
    franchise_id?: true
    _all?: true
  }

  export type MerchantAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which merchant to aggregate.
     */
    where?: merchantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of merchants to fetch.
     */
    orderBy?: merchantOrderByWithRelationInput | merchantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: merchantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` merchants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` merchants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned merchants
    **/
    _count?: true | MerchantCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MerchantMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MerchantMaxAggregateInputType
  }

  export type GetMerchantAggregateType<T extends MerchantAggregateArgs> = {
        [P in keyof T & keyof AggregateMerchant]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMerchant[P]>
      : GetScalarType<T[P], AggregateMerchant[P]>
  }




  export type merchantGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: merchantWhereInput
    orderBy?: merchantOrderByWithAggregationInput | merchantOrderByWithAggregationInput[]
    by: MerchantScalarFieldEnum[] | MerchantScalarFieldEnum
    having?: merchantScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MerchantCountAggregateInputType | true
    _min?: MerchantMinAggregateInputType
    _max?: MerchantMaxAggregateInputType
  }

  export type MerchantGroupByOutputType = {
    id: string
    created_at: Date
    created_by: string
    updated_at: Date | null
    updated_by: string | null
    name: string
    franchise_id: string | null
    _count: MerchantCountAggregateOutputType | null
    _min: MerchantMinAggregateOutputType | null
    _max: MerchantMaxAggregateOutputType | null
  }

  type GetMerchantGroupByPayload<T extends merchantGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MerchantGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MerchantGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MerchantGroupByOutputType[P]>
            : GetScalarType<T[P], MerchantGroupByOutputType[P]>
        }
      >
    >


  export type merchantSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    name?: boolean
    franchise_id?: boolean
    franchise?: boolean | merchant$franchiseArgs<ExtArgs>
    tracking?: boolean | merchant$trackingArgs<ExtArgs>
    tracking_history?: boolean | merchant$tracking_historyArgs<ExtArgs>
    _count?: boolean | MerchantCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["merchant"]>



  export type merchantSelectScalar = {
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    name?: boolean
    franchise_id?: boolean
  }

  export type merchantOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "created_at" | "created_by" | "updated_at" | "updated_by" | "name" | "franchise_id", ExtArgs["result"]["merchant"]>
  export type merchantInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | merchant$franchiseArgs<ExtArgs>
    tracking?: boolean | merchant$trackingArgs<ExtArgs>
    tracking_history?: boolean | merchant$tracking_historyArgs<ExtArgs>
    _count?: boolean | MerchantCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $merchantPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "merchant"
    objects: {
      franchise: Prisma.$franchisePayload<ExtArgs> | null
      tracking: Prisma.$trackingPayload<ExtArgs>[]
      tracking_history: Prisma.$tracking_historyPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      created_at: Date
      created_by: string
      updated_at: Date | null
      updated_by: string | null
      name: string
      franchise_id: string | null
    }, ExtArgs["result"]["merchant"]>
    composites: {}
  }

  type merchantGetPayload<S extends boolean | null | undefined | merchantDefaultArgs> = $Result.GetResult<Prisma.$merchantPayload, S>

  type merchantCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<merchantFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MerchantCountAggregateInputType | true
    }

  export interface merchantDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['merchant'], meta: { name: 'merchant' } }
    /**
     * Find zero or one Merchant that matches the filter.
     * @param {merchantFindUniqueArgs} args - Arguments to find a Merchant
     * @example
     * // Get one Merchant
     * const merchant = await prisma.merchant.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends merchantFindUniqueArgs>(args: SelectSubset<T, merchantFindUniqueArgs<ExtArgs>>): Prisma__merchantClient<$Result.GetResult<Prisma.$merchantPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Merchant that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {merchantFindUniqueOrThrowArgs} args - Arguments to find a Merchant
     * @example
     * // Get one Merchant
     * const merchant = await prisma.merchant.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends merchantFindUniqueOrThrowArgs>(args: SelectSubset<T, merchantFindUniqueOrThrowArgs<ExtArgs>>): Prisma__merchantClient<$Result.GetResult<Prisma.$merchantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Merchant that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {merchantFindFirstArgs} args - Arguments to find a Merchant
     * @example
     * // Get one Merchant
     * const merchant = await prisma.merchant.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends merchantFindFirstArgs>(args?: SelectSubset<T, merchantFindFirstArgs<ExtArgs>>): Prisma__merchantClient<$Result.GetResult<Prisma.$merchantPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Merchant that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {merchantFindFirstOrThrowArgs} args - Arguments to find a Merchant
     * @example
     * // Get one Merchant
     * const merchant = await prisma.merchant.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends merchantFindFirstOrThrowArgs>(args?: SelectSubset<T, merchantFindFirstOrThrowArgs<ExtArgs>>): Prisma__merchantClient<$Result.GetResult<Prisma.$merchantPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Merchants that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {merchantFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Merchants
     * const merchants = await prisma.merchant.findMany()
     * 
     * // Get first 10 Merchants
     * const merchants = await prisma.merchant.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const merchantWithIdOnly = await prisma.merchant.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends merchantFindManyArgs>(args?: SelectSubset<T, merchantFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$merchantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Merchant.
     * @param {merchantCreateArgs} args - Arguments to create a Merchant.
     * @example
     * // Create one Merchant
     * const Merchant = await prisma.merchant.create({
     *   data: {
     *     // ... data to create a Merchant
     *   }
     * })
     * 
     */
    create<T extends merchantCreateArgs>(args: SelectSubset<T, merchantCreateArgs<ExtArgs>>): Prisma__merchantClient<$Result.GetResult<Prisma.$merchantPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Merchants.
     * @param {merchantCreateManyArgs} args - Arguments to create many Merchants.
     * @example
     * // Create many Merchants
     * const merchant = await prisma.merchant.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends merchantCreateManyArgs>(args?: SelectSubset<T, merchantCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Merchant.
     * @param {merchantDeleteArgs} args - Arguments to delete one Merchant.
     * @example
     * // Delete one Merchant
     * const Merchant = await prisma.merchant.delete({
     *   where: {
     *     // ... filter to delete one Merchant
     *   }
     * })
     * 
     */
    delete<T extends merchantDeleteArgs>(args: SelectSubset<T, merchantDeleteArgs<ExtArgs>>): Prisma__merchantClient<$Result.GetResult<Prisma.$merchantPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Merchant.
     * @param {merchantUpdateArgs} args - Arguments to update one Merchant.
     * @example
     * // Update one Merchant
     * const merchant = await prisma.merchant.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends merchantUpdateArgs>(args: SelectSubset<T, merchantUpdateArgs<ExtArgs>>): Prisma__merchantClient<$Result.GetResult<Prisma.$merchantPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Merchants.
     * @param {merchantDeleteManyArgs} args - Arguments to filter Merchants to delete.
     * @example
     * // Delete a few Merchants
     * const { count } = await prisma.merchant.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends merchantDeleteManyArgs>(args?: SelectSubset<T, merchantDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Merchants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {merchantUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Merchants
     * const merchant = await prisma.merchant.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends merchantUpdateManyArgs>(args: SelectSubset<T, merchantUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Merchant.
     * @param {merchantUpsertArgs} args - Arguments to update or create a Merchant.
     * @example
     * // Update or create a Merchant
     * const merchant = await prisma.merchant.upsert({
     *   create: {
     *     // ... data to create a Merchant
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Merchant we want to update
     *   }
     * })
     */
    upsert<T extends merchantUpsertArgs>(args: SelectSubset<T, merchantUpsertArgs<ExtArgs>>): Prisma__merchantClient<$Result.GetResult<Prisma.$merchantPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Merchants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {merchantCountArgs} args - Arguments to filter Merchants to count.
     * @example
     * // Count the number of Merchants
     * const count = await prisma.merchant.count({
     *   where: {
     *     // ... the filter for the Merchants we want to count
     *   }
     * })
    **/
    count<T extends merchantCountArgs>(
      args?: Subset<T, merchantCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MerchantCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Merchant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MerchantAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MerchantAggregateArgs>(args: Subset<T, MerchantAggregateArgs>): Prisma.PrismaPromise<GetMerchantAggregateType<T>>

    /**
     * Group by Merchant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {merchantGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends merchantGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: merchantGroupByArgs['orderBy'] }
        : { orderBy?: merchantGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, merchantGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMerchantGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the merchant model
   */
  readonly fields: merchantFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for merchant.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__merchantClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    franchise<T extends merchant$franchiseArgs<ExtArgs> = {}>(args?: Subset<T, merchant$franchiseArgs<ExtArgs>>): Prisma__franchiseClient<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    tracking<T extends merchant$trackingArgs<ExtArgs> = {}>(args?: Subset<T, merchant$trackingArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$trackingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tracking_history<T extends merchant$tracking_historyArgs<ExtArgs> = {}>(args?: Subset<T, merchant$tracking_historyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$tracking_historyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the merchant model
   */
  interface merchantFieldRefs {
    readonly id: FieldRef<"merchant", 'String'>
    readonly created_at: FieldRef<"merchant", 'DateTime'>
    readonly created_by: FieldRef<"merchant", 'String'>
    readonly updated_at: FieldRef<"merchant", 'DateTime'>
    readonly updated_by: FieldRef<"merchant", 'String'>
    readonly name: FieldRef<"merchant", 'String'>
    readonly franchise_id: FieldRef<"merchant", 'String'>
  }
    

  // Custom InputTypes
  /**
   * merchant findUnique
   */
  export type merchantFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the merchant
     */
    select?: merchantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the merchant
     */
    omit?: merchantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: merchantInclude<ExtArgs> | null
    /**
     * Filter, which merchant to fetch.
     */
    where: merchantWhereUniqueInput
  }

  /**
   * merchant findUniqueOrThrow
   */
  export type merchantFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the merchant
     */
    select?: merchantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the merchant
     */
    omit?: merchantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: merchantInclude<ExtArgs> | null
    /**
     * Filter, which merchant to fetch.
     */
    where: merchantWhereUniqueInput
  }

  /**
   * merchant findFirst
   */
  export type merchantFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the merchant
     */
    select?: merchantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the merchant
     */
    omit?: merchantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: merchantInclude<ExtArgs> | null
    /**
     * Filter, which merchant to fetch.
     */
    where?: merchantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of merchants to fetch.
     */
    orderBy?: merchantOrderByWithRelationInput | merchantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for merchants.
     */
    cursor?: merchantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` merchants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` merchants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of merchants.
     */
    distinct?: MerchantScalarFieldEnum | MerchantScalarFieldEnum[]
  }

  /**
   * merchant findFirstOrThrow
   */
  export type merchantFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the merchant
     */
    select?: merchantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the merchant
     */
    omit?: merchantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: merchantInclude<ExtArgs> | null
    /**
     * Filter, which merchant to fetch.
     */
    where?: merchantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of merchants to fetch.
     */
    orderBy?: merchantOrderByWithRelationInput | merchantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for merchants.
     */
    cursor?: merchantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` merchants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` merchants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of merchants.
     */
    distinct?: MerchantScalarFieldEnum | MerchantScalarFieldEnum[]
  }

  /**
   * merchant findMany
   */
  export type merchantFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the merchant
     */
    select?: merchantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the merchant
     */
    omit?: merchantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: merchantInclude<ExtArgs> | null
    /**
     * Filter, which merchants to fetch.
     */
    where?: merchantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of merchants to fetch.
     */
    orderBy?: merchantOrderByWithRelationInput | merchantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing merchants.
     */
    cursor?: merchantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` merchants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` merchants.
     */
    skip?: number
    distinct?: MerchantScalarFieldEnum | MerchantScalarFieldEnum[]
  }

  /**
   * merchant create
   */
  export type merchantCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the merchant
     */
    select?: merchantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the merchant
     */
    omit?: merchantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: merchantInclude<ExtArgs> | null
    /**
     * The data needed to create a merchant.
     */
    data: XOR<merchantCreateInput, merchantUncheckedCreateInput>
  }

  /**
   * merchant createMany
   */
  export type merchantCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many merchants.
     */
    data: merchantCreateManyInput | merchantCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * merchant update
   */
  export type merchantUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the merchant
     */
    select?: merchantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the merchant
     */
    omit?: merchantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: merchantInclude<ExtArgs> | null
    /**
     * The data needed to update a merchant.
     */
    data: XOR<merchantUpdateInput, merchantUncheckedUpdateInput>
    /**
     * Choose, which merchant to update.
     */
    where: merchantWhereUniqueInput
  }

  /**
   * merchant updateMany
   */
  export type merchantUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update merchants.
     */
    data: XOR<merchantUpdateManyMutationInput, merchantUncheckedUpdateManyInput>
    /**
     * Filter which merchants to update
     */
    where?: merchantWhereInput
    /**
     * Limit how many merchants to update.
     */
    limit?: number
  }

  /**
   * merchant upsert
   */
  export type merchantUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the merchant
     */
    select?: merchantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the merchant
     */
    omit?: merchantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: merchantInclude<ExtArgs> | null
    /**
     * The filter to search for the merchant to update in case it exists.
     */
    where: merchantWhereUniqueInput
    /**
     * In case the merchant found by the `where` argument doesn't exist, create a new merchant with this data.
     */
    create: XOR<merchantCreateInput, merchantUncheckedCreateInput>
    /**
     * In case the merchant was found with the provided `where` argument, update it with this data.
     */
    update: XOR<merchantUpdateInput, merchantUncheckedUpdateInput>
  }

  /**
   * merchant delete
   */
  export type merchantDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the merchant
     */
    select?: merchantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the merchant
     */
    omit?: merchantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: merchantInclude<ExtArgs> | null
    /**
     * Filter which merchant to delete.
     */
    where: merchantWhereUniqueInput
  }

  /**
   * merchant deleteMany
   */
  export type merchantDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which merchants to delete
     */
    where?: merchantWhereInput
    /**
     * Limit how many merchants to delete.
     */
    limit?: number
  }

  /**
   * merchant.franchise
   */
  export type merchant$franchiseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    where?: franchiseWhereInput
  }

  /**
   * merchant.tracking
   */
  export type merchant$trackingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking
     */
    select?: trackingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking
     */
    omit?: trackingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trackingInclude<ExtArgs> | null
    where?: trackingWhereInput
    orderBy?: trackingOrderByWithRelationInput | trackingOrderByWithRelationInput[]
    cursor?: trackingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TrackingScalarFieldEnum | TrackingScalarFieldEnum[]
  }

  /**
   * merchant.tracking_history
   */
  export type merchant$tracking_historyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking_history
     */
    select?: tracking_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking_history
     */
    omit?: tracking_historyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tracking_historyInclude<ExtArgs> | null
    where?: tracking_historyWhereInput
    orderBy?: tracking_historyOrderByWithRelationInput | tracking_historyOrderByWithRelationInput[]
    cursor?: tracking_historyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Tracking_historyScalarFieldEnum | Tracking_historyScalarFieldEnum[]
  }

  /**
   * merchant without action
   */
  export type merchantDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the merchant
     */
    select?: merchantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the merchant
     */
    omit?: merchantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: merchantInclude<ExtArgs> | null
  }


  /**
   * Model teacher
   */

  export type AggregateTeacher = {
    _count: TeacherCountAggregateOutputType | null
    _min: TeacherMinAggregateOutputType | null
    _max: TeacherMaxAggregateOutputType | null
  }

  export type TeacherMinAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    name: string | null
    franchise_id: string | null
  }

  export type TeacherMaxAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    name: string | null
    franchise_id: string | null
  }

  export type TeacherCountAggregateOutputType = {
    id: number
    created_at: number
    created_by: number
    updated_at: number
    updated_by: number
    name: number
    franchise_id: number
    _all: number
  }


  export type TeacherMinAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    name?: true
    franchise_id?: true
  }

  export type TeacherMaxAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    name?: true
    franchise_id?: true
  }

  export type TeacherCountAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    name?: true
    franchise_id?: true
    _all?: true
  }

  export type TeacherAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which teacher to aggregate.
     */
    where?: teacherWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of teachers to fetch.
     */
    orderBy?: teacherOrderByWithRelationInput | teacherOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: teacherWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` teachers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` teachers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned teachers
    **/
    _count?: true | TeacherCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TeacherMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TeacherMaxAggregateInputType
  }

  export type GetTeacherAggregateType<T extends TeacherAggregateArgs> = {
        [P in keyof T & keyof AggregateTeacher]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTeacher[P]>
      : GetScalarType<T[P], AggregateTeacher[P]>
  }




  export type teacherGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: teacherWhereInput
    orderBy?: teacherOrderByWithAggregationInput | teacherOrderByWithAggregationInput[]
    by: TeacherScalarFieldEnum[] | TeacherScalarFieldEnum
    having?: teacherScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TeacherCountAggregateInputType | true
    _min?: TeacherMinAggregateInputType
    _max?: TeacherMaxAggregateInputType
  }

  export type TeacherGroupByOutputType = {
    id: string
    created_at: Date
    created_by: string
    updated_at: Date | null
    updated_by: string | null
    name: string
    franchise_id: string | null
    _count: TeacherCountAggregateOutputType | null
    _min: TeacherMinAggregateOutputType | null
    _max: TeacherMaxAggregateOutputType | null
  }

  type GetTeacherGroupByPayload<T extends teacherGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TeacherGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TeacherGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TeacherGroupByOutputType[P]>
            : GetScalarType<T[P], TeacherGroupByOutputType[P]>
        }
      >
    >


  export type teacherSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    name?: boolean
    franchise_id?: boolean
    lecture?: boolean | teacher$lectureArgs<ExtArgs>
    franchise?: boolean | teacher$franchiseArgs<ExtArgs>
    _count?: boolean | TeacherCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["teacher"]>



  export type teacherSelectScalar = {
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    name?: boolean
    franchise_id?: boolean
  }

  export type teacherOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "created_at" | "created_by" | "updated_at" | "updated_by" | "name" | "franchise_id", ExtArgs["result"]["teacher"]>
  export type teacherInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lecture?: boolean | teacher$lectureArgs<ExtArgs>
    franchise?: boolean | teacher$franchiseArgs<ExtArgs>
    _count?: boolean | TeacherCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $teacherPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "teacher"
    objects: {
      lecture: Prisma.$lecturePayload<ExtArgs>[]
      franchise: Prisma.$franchisePayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      created_at: Date
      created_by: string
      updated_at: Date | null
      updated_by: string | null
      name: string
      franchise_id: string | null
    }, ExtArgs["result"]["teacher"]>
    composites: {}
  }

  type teacherGetPayload<S extends boolean | null | undefined | teacherDefaultArgs> = $Result.GetResult<Prisma.$teacherPayload, S>

  type teacherCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<teacherFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TeacherCountAggregateInputType | true
    }

  export interface teacherDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['teacher'], meta: { name: 'teacher' } }
    /**
     * Find zero or one Teacher that matches the filter.
     * @param {teacherFindUniqueArgs} args - Arguments to find a Teacher
     * @example
     * // Get one Teacher
     * const teacher = await prisma.teacher.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends teacherFindUniqueArgs>(args: SelectSubset<T, teacherFindUniqueArgs<ExtArgs>>): Prisma__teacherClient<$Result.GetResult<Prisma.$teacherPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Teacher that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {teacherFindUniqueOrThrowArgs} args - Arguments to find a Teacher
     * @example
     * // Get one Teacher
     * const teacher = await prisma.teacher.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends teacherFindUniqueOrThrowArgs>(args: SelectSubset<T, teacherFindUniqueOrThrowArgs<ExtArgs>>): Prisma__teacherClient<$Result.GetResult<Prisma.$teacherPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Teacher that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {teacherFindFirstArgs} args - Arguments to find a Teacher
     * @example
     * // Get one Teacher
     * const teacher = await prisma.teacher.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends teacherFindFirstArgs>(args?: SelectSubset<T, teacherFindFirstArgs<ExtArgs>>): Prisma__teacherClient<$Result.GetResult<Prisma.$teacherPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Teacher that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {teacherFindFirstOrThrowArgs} args - Arguments to find a Teacher
     * @example
     * // Get one Teacher
     * const teacher = await prisma.teacher.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends teacherFindFirstOrThrowArgs>(args?: SelectSubset<T, teacherFindFirstOrThrowArgs<ExtArgs>>): Prisma__teacherClient<$Result.GetResult<Prisma.$teacherPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Teachers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {teacherFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Teachers
     * const teachers = await prisma.teacher.findMany()
     * 
     * // Get first 10 Teachers
     * const teachers = await prisma.teacher.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const teacherWithIdOnly = await prisma.teacher.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends teacherFindManyArgs>(args?: SelectSubset<T, teacherFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$teacherPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Teacher.
     * @param {teacherCreateArgs} args - Arguments to create a Teacher.
     * @example
     * // Create one Teacher
     * const Teacher = await prisma.teacher.create({
     *   data: {
     *     // ... data to create a Teacher
     *   }
     * })
     * 
     */
    create<T extends teacherCreateArgs>(args: SelectSubset<T, teacherCreateArgs<ExtArgs>>): Prisma__teacherClient<$Result.GetResult<Prisma.$teacherPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Teachers.
     * @param {teacherCreateManyArgs} args - Arguments to create many Teachers.
     * @example
     * // Create many Teachers
     * const teacher = await prisma.teacher.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends teacherCreateManyArgs>(args?: SelectSubset<T, teacherCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Teacher.
     * @param {teacherDeleteArgs} args - Arguments to delete one Teacher.
     * @example
     * // Delete one Teacher
     * const Teacher = await prisma.teacher.delete({
     *   where: {
     *     // ... filter to delete one Teacher
     *   }
     * })
     * 
     */
    delete<T extends teacherDeleteArgs>(args: SelectSubset<T, teacherDeleteArgs<ExtArgs>>): Prisma__teacherClient<$Result.GetResult<Prisma.$teacherPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Teacher.
     * @param {teacherUpdateArgs} args - Arguments to update one Teacher.
     * @example
     * // Update one Teacher
     * const teacher = await prisma.teacher.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends teacherUpdateArgs>(args: SelectSubset<T, teacherUpdateArgs<ExtArgs>>): Prisma__teacherClient<$Result.GetResult<Prisma.$teacherPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Teachers.
     * @param {teacherDeleteManyArgs} args - Arguments to filter Teachers to delete.
     * @example
     * // Delete a few Teachers
     * const { count } = await prisma.teacher.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends teacherDeleteManyArgs>(args?: SelectSubset<T, teacherDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Teachers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {teacherUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Teachers
     * const teacher = await prisma.teacher.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends teacherUpdateManyArgs>(args: SelectSubset<T, teacherUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Teacher.
     * @param {teacherUpsertArgs} args - Arguments to update or create a Teacher.
     * @example
     * // Update or create a Teacher
     * const teacher = await prisma.teacher.upsert({
     *   create: {
     *     // ... data to create a Teacher
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Teacher we want to update
     *   }
     * })
     */
    upsert<T extends teacherUpsertArgs>(args: SelectSubset<T, teacherUpsertArgs<ExtArgs>>): Prisma__teacherClient<$Result.GetResult<Prisma.$teacherPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Teachers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {teacherCountArgs} args - Arguments to filter Teachers to count.
     * @example
     * // Count the number of Teachers
     * const count = await prisma.teacher.count({
     *   where: {
     *     // ... the filter for the Teachers we want to count
     *   }
     * })
    **/
    count<T extends teacherCountArgs>(
      args?: Subset<T, teacherCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TeacherCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Teacher.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TeacherAggregateArgs>(args: Subset<T, TeacherAggregateArgs>): Prisma.PrismaPromise<GetTeacherAggregateType<T>>

    /**
     * Group by Teacher.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {teacherGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends teacherGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: teacherGroupByArgs['orderBy'] }
        : { orderBy?: teacherGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, teacherGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTeacherGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the teacher model
   */
  readonly fields: teacherFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for teacher.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__teacherClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    lecture<T extends teacher$lectureArgs<ExtArgs> = {}>(args?: Subset<T, teacher$lectureArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$lecturePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    franchise<T extends teacher$franchiseArgs<ExtArgs> = {}>(args?: Subset<T, teacher$franchiseArgs<ExtArgs>>): Prisma__franchiseClient<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the teacher model
   */
  interface teacherFieldRefs {
    readonly id: FieldRef<"teacher", 'String'>
    readonly created_at: FieldRef<"teacher", 'DateTime'>
    readonly created_by: FieldRef<"teacher", 'String'>
    readonly updated_at: FieldRef<"teacher", 'DateTime'>
    readonly updated_by: FieldRef<"teacher", 'String'>
    readonly name: FieldRef<"teacher", 'String'>
    readonly franchise_id: FieldRef<"teacher", 'String'>
  }
    

  // Custom InputTypes
  /**
   * teacher findUnique
   */
  export type teacherFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the teacher
     */
    select?: teacherSelect<ExtArgs> | null
    /**
     * Omit specific fields from the teacher
     */
    omit?: teacherOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: teacherInclude<ExtArgs> | null
    /**
     * Filter, which teacher to fetch.
     */
    where: teacherWhereUniqueInput
  }

  /**
   * teacher findUniqueOrThrow
   */
  export type teacherFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the teacher
     */
    select?: teacherSelect<ExtArgs> | null
    /**
     * Omit specific fields from the teacher
     */
    omit?: teacherOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: teacherInclude<ExtArgs> | null
    /**
     * Filter, which teacher to fetch.
     */
    where: teacherWhereUniqueInput
  }

  /**
   * teacher findFirst
   */
  export type teacherFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the teacher
     */
    select?: teacherSelect<ExtArgs> | null
    /**
     * Omit specific fields from the teacher
     */
    omit?: teacherOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: teacherInclude<ExtArgs> | null
    /**
     * Filter, which teacher to fetch.
     */
    where?: teacherWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of teachers to fetch.
     */
    orderBy?: teacherOrderByWithRelationInput | teacherOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for teachers.
     */
    cursor?: teacherWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` teachers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` teachers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of teachers.
     */
    distinct?: TeacherScalarFieldEnum | TeacherScalarFieldEnum[]
  }

  /**
   * teacher findFirstOrThrow
   */
  export type teacherFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the teacher
     */
    select?: teacherSelect<ExtArgs> | null
    /**
     * Omit specific fields from the teacher
     */
    omit?: teacherOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: teacherInclude<ExtArgs> | null
    /**
     * Filter, which teacher to fetch.
     */
    where?: teacherWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of teachers to fetch.
     */
    orderBy?: teacherOrderByWithRelationInput | teacherOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for teachers.
     */
    cursor?: teacherWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` teachers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` teachers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of teachers.
     */
    distinct?: TeacherScalarFieldEnum | TeacherScalarFieldEnum[]
  }

  /**
   * teacher findMany
   */
  export type teacherFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the teacher
     */
    select?: teacherSelect<ExtArgs> | null
    /**
     * Omit specific fields from the teacher
     */
    omit?: teacherOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: teacherInclude<ExtArgs> | null
    /**
     * Filter, which teachers to fetch.
     */
    where?: teacherWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of teachers to fetch.
     */
    orderBy?: teacherOrderByWithRelationInput | teacherOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing teachers.
     */
    cursor?: teacherWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` teachers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` teachers.
     */
    skip?: number
    distinct?: TeacherScalarFieldEnum | TeacherScalarFieldEnum[]
  }

  /**
   * teacher create
   */
  export type teacherCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the teacher
     */
    select?: teacherSelect<ExtArgs> | null
    /**
     * Omit specific fields from the teacher
     */
    omit?: teacherOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: teacherInclude<ExtArgs> | null
    /**
     * The data needed to create a teacher.
     */
    data: XOR<teacherCreateInput, teacherUncheckedCreateInput>
  }

  /**
   * teacher createMany
   */
  export type teacherCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many teachers.
     */
    data: teacherCreateManyInput | teacherCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * teacher update
   */
  export type teacherUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the teacher
     */
    select?: teacherSelect<ExtArgs> | null
    /**
     * Omit specific fields from the teacher
     */
    omit?: teacherOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: teacherInclude<ExtArgs> | null
    /**
     * The data needed to update a teacher.
     */
    data: XOR<teacherUpdateInput, teacherUncheckedUpdateInput>
    /**
     * Choose, which teacher to update.
     */
    where: teacherWhereUniqueInput
  }

  /**
   * teacher updateMany
   */
  export type teacherUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update teachers.
     */
    data: XOR<teacherUpdateManyMutationInput, teacherUncheckedUpdateManyInput>
    /**
     * Filter which teachers to update
     */
    where?: teacherWhereInput
    /**
     * Limit how many teachers to update.
     */
    limit?: number
  }

  /**
   * teacher upsert
   */
  export type teacherUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the teacher
     */
    select?: teacherSelect<ExtArgs> | null
    /**
     * Omit specific fields from the teacher
     */
    omit?: teacherOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: teacherInclude<ExtArgs> | null
    /**
     * The filter to search for the teacher to update in case it exists.
     */
    where: teacherWhereUniqueInput
    /**
     * In case the teacher found by the `where` argument doesn't exist, create a new teacher with this data.
     */
    create: XOR<teacherCreateInput, teacherUncheckedCreateInput>
    /**
     * In case the teacher was found with the provided `where` argument, update it with this data.
     */
    update: XOR<teacherUpdateInput, teacherUncheckedUpdateInput>
  }

  /**
   * teacher delete
   */
  export type teacherDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the teacher
     */
    select?: teacherSelect<ExtArgs> | null
    /**
     * Omit specific fields from the teacher
     */
    omit?: teacherOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: teacherInclude<ExtArgs> | null
    /**
     * Filter which teacher to delete.
     */
    where: teacherWhereUniqueInput
  }

  /**
   * teacher deleteMany
   */
  export type teacherDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which teachers to delete
     */
    where?: teacherWhereInput
    /**
     * Limit how many teachers to delete.
     */
    limit?: number
  }

  /**
   * teacher.lecture
   */
  export type teacher$lectureArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lecture
     */
    select?: lectureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the lecture
     */
    omit?: lectureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: lectureInclude<ExtArgs> | null
    where?: lectureWhereInput
    orderBy?: lectureOrderByWithRelationInput | lectureOrderByWithRelationInput[]
    cursor?: lectureWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LectureScalarFieldEnum | LectureScalarFieldEnum[]
  }

  /**
   * teacher.franchise
   */
  export type teacher$franchiseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    where?: franchiseWhereInput
  }

  /**
   * teacher without action
   */
  export type teacherDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the teacher
     */
    select?: teacherSelect<ExtArgs> | null
    /**
     * Omit specific fields from the teacher
     */
    omit?: teacherOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: teacherInclude<ExtArgs> | null
  }


  /**
   * Model tracking
   */

  export type AggregateTracking = {
    _count: TrackingCountAggregateOutputType | null
    _avg: TrackingAvgAggregateOutputType | null
    _sum: TrackingSumAggregateOutputType | null
    _min: TrackingMinAggregateOutputType | null
    _max: TrackingMaxAggregateOutputType | null
  }

  export type TrackingAvgAggregateOutputType = {
    ad_cost: number | null
  }

  export type TrackingSumAggregateOutputType = {
    ad_cost: bigint | null
  }

  export type TrackingMinAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    ad_cost: bigint | null
    parameter_name: string | null
    franchise_id: string | null
    lecture_id: string | null
    medium_id: string | null
    merchant_id: string | null
    published_at: Date | null
  }

  export type TrackingMaxAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    ad_cost: bigint | null
    parameter_name: string | null
    franchise_id: string | null
    lecture_id: string | null
    medium_id: string | null
    merchant_id: string | null
    published_at: Date | null
  }

  export type TrackingCountAggregateOutputType = {
    id: number
    created_at: number
    created_by: number
    updated_at: number
    updated_by: number
    ad_cost: number
    parameter_name: number
    franchise_id: number
    lecture_id: number
    medium_id: number
    merchant_id: number
    published_at: number
    _all: number
  }


  export type TrackingAvgAggregateInputType = {
    ad_cost?: true
  }

  export type TrackingSumAggregateInputType = {
    ad_cost?: true
  }

  export type TrackingMinAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    ad_cost?: true
    parameter_name?: true
    franchise_id?: true
    lecture_id?: true
    medium_id?: true
    merchant_id?: true
    published_at?: true
  }

  export type TrackingMaxAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    ad_cost?: true
    parameter_name?: true
    franchise_id?: true
    lecture_id?: true
    medium_id?: true
    merchant_id?: true
    published_at?: true
  }

  export type TrackingCountAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    ad_cost?: true
    parameter_name?: true
    franchise_id?: true
    lecture_id?: true
    medium_id?: true
    merchant_id?: true
    published_at?: true
    _all?: true
  }

  export type TrackingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which tracking to aggregate.
     */
    where?: trackingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of trackings to fetch.
     */
    orderBy?: trackingOrderByWithRelationInput | trackingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: trackingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` trackings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` trackings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned trackings
    **/
    _count?: true | TrackingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TrackingAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TrackingSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TrackingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TrackingMaxAggregateInputType
  }

  export type GetTrackingAggregateType<T extends TrackingAggregateArgs> = {
        [P in keyof T & keyof AggregateTracking]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTracking[P]>
      : GetScalarType<T[P], AggregateTracking[P]>
  }




  export type trackingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: trackingWhereInput
    orderBy?: trackingOrderByWithAggregationInput | trackingOrderByWithAggregationInput[]
    by: TrackingScalarFieldEnum[] | TrackingScalarFieldEnum
    having?: trackingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TrackingCountAggregateInputType | true
    _avg?: TrackingAvgAggregateInputType
    _sum?: TrackingSumAggregateInputType
    _min?: TrackingMinAggregateInputType
    _max?: TrackingMaxAggregateInputType
  }

  export type TrackingGroupByOutputType = {
    id: string
    created_at: Date
    created_by: string
    updated_at: Date | null
    updated_by: string | null
    ad_cost: bigint
    parameter_name: string
    franchise_id: string | null
    lecture_id: string
    medium_id: string
    merchant_id: string
    published_at: Date | null
    _count: TrackingCountAggregateOutputType | null
    _avg: TrackingAvgAggregateOutputType | null
    _sum: TrackingSumAggregateOutputType | null
    _min: TrackingMinAggregateOutputType | null
    _max: TrackingMaxAggregateOutputType | null
  }

  type GetTrackingGroupByPayload<T extends trackingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TrackingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TrackingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TrackingGroupByOutputType[P]>
            : GetScalarType<T[P], TrackingGroupByOutputType[P]>
        }
      >
    >


  export type trackingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    ad_cost?: boolean
    parameter_name?: boolean
    franchise_id?: boolean
    lecture_id?: boolean
    medium_id?: boolean
    merchant_id?: boolean
    published_at?: boolean
    franchise?: boolean | tracking$franchiseArgs<ExtArgs>
    lecture?: boolean | lectureDefaultArgs<ExtArgs>
    medium?: boolean | mediumDefaultArgs<ExtArgs>
    merchant?: boolean | merchantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tracking"]>



  export type trackingSelectScalar = {
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    ad_cost?: boolean
    parameter_name?: boolean
    franchise_id?: boolean
    lecture_id?: boolean
    medium_id?: boolean
    merchant_id?: boolean
    published_at?: boolean
  }

  export type trackingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "created_at" | "created_by" | "updated_at" | "updated_by" | "ad_cost" | "parameter_name" | "franchise_id" | "lecture_id" | "medium_id" | "merchant_id" | "published_at", ExtArgs["result"]["tracking"]>
  export type trackingInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | tracking$franchiseArgs<ExtArgs>
    lecture?: boolean | lectureDefaultArgs<ExtArgs>
    medium?: boolean | mediumDefaultArgs<ExtArgs>
    merchant?: boolean | merchantDefaultArgs<ExtArgs>
  }

  export type $trackingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "tracking"
    objects: {
      franchise: Prisma.$franchisePayload<ExtArgs> | null
      lecture: Prisma.$lecturePayload<ExtArgs>
      medium: Prisma.$mediumPayload<ExtArgs>
      merchant: Prisma.$merchantPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      created_at: Date
      created_by: string
      updated_at: Date | null
      updated_by: string | null
      ad_cost: bigint
      parameter_name: string
      franchise_id: string | null
      lecture_id: string
      medium_id: string
      merchant_id: string
      published_at: Date | null
    }, ExtArgs["result"]["tracking"]>
    composites: {}
  }

  type trackingGetPayload<S extends boolean | null | undefined | trackingDefaultArgs> = $Result.GetResult<Prisma.$trackingPayload, S>

  type trackingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<trackingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TrackingCountAggregateInputType | true
    }

  export interface trackingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['tracking'], meta: { name: 'tracking' } }
    /**
     * Find zero or one Tracking that matches the filter.
     * @param {trackingFindUniqueArgs} args - Arguments to find a Tracking
     * @example
     * // Get one Tracking
     * const tracking = await prisma.tracking.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends trackingFindUniqueArgs>(args: SelectSubset<T, trackingFindUniqueArgs<ExtArgs>>): Prisma__trackingClient<$Result.GetResult<Prisma.$trackingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Tracking that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {trackingFindUniqueOrThrowArgs} args - Arguments to find a Tracking
     * @example
     * // Get one Tracking
     * const tracking = await prisma.tracking.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends trackingFindUniqueOrThrowArgs>(args: SelectSubset<T, trackingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__trackingClient<$Result.GetResult<Prisma.$trackingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tracking that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trackingFindFirstArgs} args - Arguments to find a Tracking
     * @example
     * // Get one Tracking
     * const tracking = await prisma.tracking.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends trackingFindFirstArgs>(args?: SelectSubset<T, trackingFindFirstArgs<ExtArgs>>): Prisma__trackingClient<$Result.GetResult<Prisma.$trackingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tracking that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trackingFindFirstOrThrowArgs} args - Arguments to find a Tracking
     * @example
     * // Get one Tracking
     * const tracking = await prisma.tracking.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends trackingFindFirstOrThrowArgs>(args?: SelectSubset<T, trackingFindFirstOrThrowArgs<ExtArgs>>): Prisma__trackingClient<$Result.GetResult<Prisma.$trackingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Trackings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trackingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Trackings
     * const trackings = await prisma.tracking.findMany()
     * 
     * // Get first 10 Trackings
     * const trackings = await prisma.tracking.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const trackingWithIdOnly = await prisma.tracking.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends trackingFindManyArgs>(args?: SelectSubset<T, trackingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$trackingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Tracking.
     * @param {trackingCreateArgs} args - Arguments to create a Tracking.
     * @example
     * // Create one Tracking
     * const Tracking = await prisma.tracking.create({
     *   data: {
     *     // ... data to create a Tracking
     *   }
     * })
     * 
     */
    create<T extends trackingCreateArgs>(args: SelectSubset<T, trackingCreateArgs<ExtArgs>>): Prisma__trackingClient<$Result.GetResult<Prisma.$trackingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Trackings.
     * @param {trackingCreateManyArgs} args - Arguments to create many Trackings.
     * @example
     * // Create many Trackings
     * const tracking = await prisma.tracking.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends trackingCreateManyArgs>(args?: SelectSubset<T, trackingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Tracking.
     * @param {trackingDeleteArgs} args - Arguments to delete one Tracking.
     * @example
     * // Delete one Tracking
     * const Tracking = await prisma.tracking.delete({
     *   where: {
     *     // ... filter to delete one Tracking
     *   }
     * })
     * 
     */
    delete<T extends trackingDeleteArgs>(args: SelectSubset<T, trackingDeleteArgs<ExtArgs>>): Prisma__trackingClient<$Result.GetResult<Prisma.$trackingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Tracking.
     * @param {trackingUpdateArgs} args - Arguments to update one Tracking.
     * @example
     * // Update one Tracking
     * const tracking = await prisma.tracking.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends trackingUpdateArgs>(args: SelectSubset<T, trackingUpdateArgs<ExtArgs>>): Prisma__trackingClient<$Result.GetResult<Prisma.$trackingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Trackings.
     * @param {trackingDeleteManyArgs} args - Arguments to filter Trackings to delete.
     * @example
     * // Delete a few Trackings
     * const { count } = await prisma.tracking.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends trackingDeleteManyArgs>(args?: SelectSubset<T, trackingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Trackings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trackingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Trackings
     * const tracking = await prisma.tracking.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends trackingUpdateManyArgs>(args: SelectSubset<T, trackingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Tracking.
     * @param {trackingUpsertArgs} args - Arguments to update or create a Tracking.
     * @example
     * // Update or create a Tracking
     * const tracking = await prisma.tracking.upsert({
     *   create: {
     *     // ... data to create a Tracking
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Tracking we want to update
     *   }
     * })
     */
    upsert<T extends trackingUpsertArgs>(args: SelectSubset<T, trackingUpsertArgs<ExtArgs>>): Prisma__trackingClient<$Result.GetResult<Prisma.$trackingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Trackings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trackingCountArgs} args - Arguments to filter Trackings to count.
     * @example
     * // Count the number of Trackings
     * const count = await prisma.tracking.count({
     *   where: {
     *     // ... the filter for the Trackings we want to count
     *   }
     * })
    **/
    count<T extends trackingCountArgs>(
      args?: Subset<T, trackingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TrackingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Tracking.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrackingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TrackingAggregateArgs>(args: Subset<T, TrackingAggregateArgs>): Prisma.PrismaPromise<GetTrackingAggregateType<T>>

    /**
     * Group by Tracking.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trackingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends trackingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: trackingGroupByArgs['orderBy'] }
        : { orderBy?: trackingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, trackingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTrackingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the tracking model
   */
  readonly fields: trackingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for tracking.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__trackingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    franchise<T extends tracking$franchiseArgs<ExtArgs> = {}>(args?: Subset<T, tracking$franchiseArgs<ExtArgs>>): Prisma__franchiseClient<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    lecture<T extends lectureDefaultArgs<ExtArgs> = {}>(args?: Subset<T, lectureDefaultArgs<ExtArgs>>): Prisma__lectureClient<$Result.GetResult<Prisma.$lecturePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    medium<T extends mediumDefaultArgs<ExtArgs> = {}>(args?: Subset<T, mediumDefaultArgs<ExtArgs>>): Prisma__mediumClient<$Result.GetResult<Prisma.$mediumPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    merchant<T extends merchantDefaultArgs<ExtArgs> = {}>(args?: Subset<T, merchantDefaultArgs<ExtArgs>>): Prisma__merchantClient<$Result.GetResult<Prisma.$merchantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the tracking model
   */
  interface trackingFieldRefs {
    readonly id: FieldRef<"tracking", 'String'>
    readonly created_at: FieldRef<"tracking", 'DateTime'>
    readonly created_by: FieldRef<"tracking", 'String'>
    readonly updated_at: FieldRef<"tracking", 'DateTime'>
    readonly updated_by: FieldRef<"tracking", 'String'>
    readonly ad_cost: FieldRef<"tracking", 'BigInt'>
    readonly parameter_name: FieldRef<"tracking", 'String'>
    readonly franchise_id: FieldRef<"tracking", 'String'>
    readonly lecture_id: FieldRef<"tracking", 'String'>
    readonly medium_id: FieldRef<"tracking", 'String'>
    readonly merchant_id: FieldRef<"tracking", 'String'>
    readonly published_at: FieldRef<"tracking", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * tracking findUnique
   */
  export type trackingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking
     */
    select?: trackingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking
     */
    omit?: trackingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trackingInclude<ExtArgs> | null
    /**
     * Filter, which tracking to fetch.
     */
    where: trackingWhereUniqueInput
  }

  /**
   * tracking findUniqueOrThrow
   */
  export type trackingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking
     */
    select?: trackingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking
     */
    omit?: trackingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trackingInclude<ExtArgs> | null
    /**
     * Filter, which tracking to fetch.
     */
    where: trackingWhereUniqueInput
  }

  /**
   * tracking findFirst
   */
  export type trackingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking
     */
    select?: trackingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking
     */
    omit?: trackingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trackingInclude<ExtArgs> | null
    /**
     * Filter, which tracking to fetch.
     */
    where?: trackingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of trackings to fetch.
     */
    orderBy?: trackingOrderByWithRelationInput | trackingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for trackings.
     */
    cursor?: trackingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` trackings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` trackings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of trackings.
     */
    distinct?: TrackingScalarFieldEnum | TrackingScalarFieldEnum[]
  }

  /**
   * tracking findFirstOrThrow
   */
  export type trackingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking
     */
    select?: trackingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking
     */
    omit?: trackingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trackingInclude<ExtArgs> | null
    /**
     * Filter, which tracking to fetch.
     */
    where?: trackingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of trackings to fetch.
     */
    orderBy?: trackingOrderByWithRelationInput | trackingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for trackings.
     */
    cursor?: trackingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` trackings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` trackings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of trackings.
     */
    distinct?: TrackingScalarFieldEnum | TrackingScalarFieldEnum[]
  }

  /**
   * tracking findMany
   */
  export type trackingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking
     */
    select?: trackingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking
     */
    omit?: trackingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trackingInclude<ExtArgs> | null
    /**
     * Filter, which trackings to fetch.
     */
    where?: trackingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of trackings to fetch.
     */
    orderBy?: trackingOrderByWithRelationInput | trackingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing trackings.
     */
    cursor?: trackingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` trackings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` trackings.
     */
    skip?: number
    distinct?: TrackingScalarFieldEnum | TrackingScalarFieldEnum[]
  }

  /**
   * tracking create
   */
  export type trackingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking
     */
    select?: trackingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking
     */
    omit?: trackingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trackingInclude<ExtArgs> | null
    /**
     * The data needed to create a tracking.
     */
    data: XOR<trackingCreateInput, trackingUncheckedCreateInput>
  }

  /**
   * tracking createMany
   */
  export type trackingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many trackings.
     */
    data: trackingCreateManyInput | trackingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * tracking update
   */
  export type trackingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking
     */
    select?: trackingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking
     */
    omit?: trackingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trackingInclude<ExtArgs> | null
    /**
     * The data needed to update a tracking.
     */
    data: XOR<trackingUpdateInput, trackingUncheckedUpdateInput>
    /**
     * Choose, which tracking to update.
     */
    where: trackingWhereUniqueInput
  }

  /**
   * tracking updateMany
   */
  export type trackingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update trackings.
     */
    data: XOR<trackingUpdateManyMutationInput, trackingUncheckedUpdateManyInput>
    /**
     * Filter which trackings to update
     */
    where?: trackingWhereInput
    /**
     * Limit how many trackings to update.
     */
    limit?: number
  }

  /**
   * tracking upsert
   */
  export type trackingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking
     */
    select?: trackingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking
     */
    omit?: trackingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trackingInclude<ExtArgs> | null
    /**
     * The filter to search for the tracking to update in case it exists.
     */
    where: trackingWhereUniqueInput
    /**
     * In case the tracking found by the `where` argument doesn't exist, create a new tracking with this data.
     */
    create: XOR<trackingCreateInput, trackingUncheckedCreateInput>
    /**
     * In case the tracking was found with the provided `where` argument, update it with this data.
     */
    update: XOR<trackingUpdateInput, trackingUncheckedUpdateInput>
  }

  /**
   * tracking delete
   */
  export type trackingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking
     */
    select?: trackingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking
     */
    omit?: trackingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trackingInclude<ExtArgs> | null
    /**
     * Filter which tracking to delete.
     */
    where: trackingWhereUniqueInput
  }

  /**
   * tracking deleteMany
   */
  export type trackingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which trackings to delete
     */
    where?: trackingWhereInput
    /**
     * Limit how many trackings to delete.
     */
    limit?: number
  }

  /**
   * tracking.franchise
   */
  export type tracking$franchiseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    where?: franchiseWhereInput
  }

  /**
   * tracking without action
   */
  export type trackingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking
     */
    select?: trackingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking
     */
    omit?: trackingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trackingInclude<ExtArgs> | null
  }


  /**
   * Model tracking_history
   */

  export type AggregateTracking_history = {
    _count: Tracking_historyCountAggregateOutputType | null
    _min: Tracking_historyMinAggregateOutputType | null
    _max: Tracking_historyMaxAggregateOutputType | null
  }

  export type Tracking_historyMinAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    inflow_url: string | null
    ip: string | null
    parameter_name: string | null
    franchise_id: string | null
    lecture_id: string | null
    medium_id: string | null
    member_id: string | null
    merchant_id: string | null
  }

  export type Tracking_historyMaxAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    inflow_url: string | null
    ip: string | null
    parameter_name: string | null
    franchise_id: string | null
    lecture_id: string | null
    medium_id: string | null
    member_id: string | null
    merchant_id: string | null
  }

  export type Tracking_historyCountAggregateOutputType = {
    id: number
    created_at: number
    created_by: number
    updated_at: number
    updated_by: number
    inflow_url: number
    ip: number
    parameter_name: number
    franchise_id: number
    lecture_id: number
    medium_id: number
    member_id: number
    merchant_id: number
    _all: number
  }


  export type Tracking_historyMinAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    inflow_url?: true
    ip?: true
    parameter_name?: true
    franchise_id?: true
    lecture_id?: true
    medium_id?: true
    member_id?: true
    merchant_id?: true
  }

  export type Tracking_historyMaxAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    inflow_url?: true
    ip?: true
    parameter_name?: true
    franchise_id?: true
    lecture_id?: true
    medium_id?: true
    member_id?: true
    merchant_id?: true
  }

  export type Tracking_historyCountAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    inflow_url?: true
    ip?: true
    parameter_name?: true
    franchise_id?: true
    lecture_id?: true
    medium_id?: true
    member_id?: true
    merchant_id?: true
    _all?: true
  }

  export type Tracking_historyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which tracking_history to aggregate.
     */
    where?: tracking_historyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tracking_histories to fetch.
     */
    orderBy?: tracking_historyOrderByWithRelationInput | tracking_historyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: tracking_historyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tracking_histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tracking_histories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned tracking_histories
    **/
    _count?: true | Tracking_historyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Tracking_historyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Tracking_historyMaxAggregateInputType
  }

  export type GetTracking_historyAggregateType<T extends Tracking_historyAggregateArgs> = {
        [P in keyof T & keyof AggregateTracking_history]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTracking_history[P]>
      : GetScalarType<T[P], AggregateTracking_history[P]>
  }




  export type tracking_historyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: tracking_historyWhereInput
    orderBy?: tracking_historyOrderByWithAggregationInput | tracking_historyOrderByWithAggregationInput[]
    by: Tracking_historyScalarFieldEnum[] | Tracking_historyScalarFieldEnum
    having?: tracking_historyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Tracking_historyCountAggregateInputType | true
    _min?: Tracking_historyMinAggregateInputType
    _max?: Tracking_historyMaxAggregateInputType
  }

  export type Tracking_historyGroupByOutputType = {
    id: string
    created_at: Date
    created_by: string
    updated_at: Date | null
    updated_by: string | null
    inflow_url: string | null
    ip: string | null
    parameter_name: string | null
    franchise_id: string | null
    lecture_id: string
    medium_id: string | null
    member_id: string
    merchant_id: string | null
    _count: Tracking_historyCountAggregateOutputType | null
    _min: Tracking_historyMinAggregateOutputType | null
    _max: Tracking_historyMaxAggregateOutputType | null
  }

  type GetTracking_historyGroupByPayload<T extends tracking_historyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Tracking_historyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Tracking_historyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Tracking_historyGroupByOutputType[P]>
            : GetScalarType<T[P], Tracking_historyGroupByOutputType[P]>
        }
      >
    >


  export type tracking_historySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    inflow_url?: boolean
    ip?: boolean
    parameter_name?: boolean
    franchise_id?: boolean
    lecture_id?: boolean
    medium_id?: boolean
    member_id?: boolean
    merchant_id?: boolean
    franchise?: boolean | tracking_history$franchiseArgs<ExtArgs>
    member?: boolean | memberDefaultArgs<ExtArgs>
    medium?: boolean | tracking_history$mediumArgs<ExtArgs>
    merchant?: boolean | tracking_history$merchantArgs<ExtArgs>
    lecture?: boolean | lectureDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tracking_history"]>



  export type tracking_historySelectScalar = {
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    inflow_url?: boolean
    ip?: boolean
    parameter_name?: boolean
    franchise_id?: boolean
    lecture_id?: boolean
    medium_id?: boolean
    member_id?: boolean
    merchant_id?: boolean
  }

  export type tracking_historyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "created_at" | "created_by" | "updated_at" | "updated_by" | "inflow_url" | "ip" | "parameter_name" | "franchise_id" | "lecture_id" | "medium_id" | "member_id" | "merchant_id", ExtArgs["result"]["tracking_history"]>
  export type tracking_historyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | tracking_history$franchiseArgs<ExtArgs>
    member?: boolean | memberDefaultArgs<ExtArgs>
    medium?: boolean | tracking_history$mediumArgs<ExtArgs>
    merchant?: boolean | tracking_history$merchantArgs<ExtArgs>
    lecture?: boolean | lectureDefaultArgs<ExtArgs>
  }

  export type $tracking_historyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "tracking_history"
    objects: {
      franchise: Prisma.$franchisePayload<ExtArgs> | null
      member: Prisma.$memberPayload<ExtArgs>
      medium: Prisma.$mediumPayload<ExtArgs> | null
      merchant: Prisma.$merchantPayload<ExtArgs> | null
      lecture: Prisma.$lecturePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      created_at: Date
      created_by: string
      updated_at: Date | null
      updated_by: string | null
      inflow_url: string | null
      ip: string | null
      parameter_name: string | null
      franchise_id: string | null
      lecture_id: string
      medium_id: string | null
      member_id: string
      merchant_id: string | null
    }, ExtArgs["result"]["tracking_history"]>
    composites: {}
  }

  type tracking_historyGetPayload<S extends boolean | null | undefined | tracking_historyDefaultArgs> = $Result.GetResult<Prisma.$tracking_historyPayload, S>

  type tracking_historyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<tracking_historyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Tracking_historyCountAggregateInputType | true
    }

  export interface tracking_historyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['tracking_history'], meta: { name: 'tracking_history' } }
    /**
     * Find zero or one Tracking_history that matches the filter.
     * @param {tracking_historyFindUniqueArgs} args - Arguments to find a Tracking_history
     * @example
     * // Get one Tracking_history
     * const tracking_history = await prisma.tracking_history.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends tracking_historyFindUniqueArgs>(args: SelectSubset<T, tracking_historyFindUniqueArgs<ExtArgs>>): Prisma__tracking_historyClient<$Result.GetResult<Prisma.$tracking_historyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Tracking_history that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {tracking_historyFindUniqueOrThrowArgs} args - Arguments to find a Tracking_history
     * @example
     * // Get one Tracking_history
     * const tracking_history = await prisma.tracking_history.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends tracking_historyFindUniqueOrThrowArgs>(args: SelectSubset<T, tracking_historyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__tracking_historyClient<$Result.GetResult<Prisma.$tracking_historyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tracking_history that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tracking_historyFindFirstArgs} args - Arguments to find a Tracking_history
     * @example
     * // Get one Tracking_history
     * const tracking_history = await prisma.tracking_history.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends tracking_historyFindFirstArgs>(args?: SelectSubset<T, tracking_historyFindFirstArgs<ExtArgs>>): Prisma__tracking_historyClient<$Result.GetResult<Prisma.$tracking_historyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tracking_history that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tracking_historyFindFirstOrThrowArgs} args - Arguments to find a Tracking_history
     * @example
     * // Get one Tracking_history
     * const tracking_history = await prisma.tracking_history.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends tracking_historyFindFirstOrThrowArgs>(args?: SelectSubset<T, tracking_historyFindFirstOrThrowArgs<ExtArgs>>): Prisma__tracking_historyClient<$Result.GetResult<Prisma.$tracking_historyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Tracking_histories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tracking_historyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tracking_histories
     * const tracking_histories = await prisma.tracking_history.findMany()
     * 
     * // Get first 10 Tracking_histories
     * const tracking_histories = await prisma.tracking_history.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tracking_historyWithIdOnly = await prisma.tracking_history.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends tracking_historyFindManyArgs>(args?: SelectSubset<T, tracking_historyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$tracking_historyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Tracking_history.
     * @param {tracking_historyCreateArgs} args - Arguments to create a Tracking_history.
     * @example
     * // Create one Tracking_history
     * const Tracking_history = await prisma.tracking_history.create({
     *   data: {
     *     // ... data to create a Tracking_history
     *   }
     * })
     * 
     */
    create<T extends tracking_historyCreateArgs>(args: SelectSubset<T, tracking_historyCreateArgs<ExtArgs>>): Prisma__tracking_historyClient<$Result.GetResult<Prisma.$tracking_historyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Tracking_histories.
     * @param {tracking_historyCreateManyArgs} args - Arguments to create many Tracking_histories.
     * @example
     * // Create many Tracking_histories
     * const tracking_history = await prisma.tracking_history.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends tracking_historyCreateManyArgs>(args?: SelectSubset<T, tracking_historyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Tracking_history.
     * @param {tracking_historyDeleteArgs} args - Arguments to delete one Tracking_history.
     * @example
     * // Delete one Tracking_history
     * const Tracking_history = await prisma.tracking_history.delete({
     *   where: {
     *     // ... filter to delete one Tracking_history
     *   }
     * })
     * 
     */
    delete<T extends tracking_historyDeleteArgs>(args: SelectSubset<T, tracking_historyDeleteArgs<ExtArgs>>): Prisma__tracking_historyClient<$Result.GetResult<Prisma.$tracking_historyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Tracking_history.
     * @param {tracking_historyUpdateArgs} args - Arguments to update one Tracking_history.
     * @example
     * // Update one Tracking_history
     * const tracking_history = await prisma.tracking_history.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends tracking_historyUpdateArgs>(args: SelectSubset<T, tracking_historyUpdateArgs<ExtArgs>>): Prisma__tracking_historyClient<$Result.GetResult<Prisma.$tracking_historyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Tracking_histories.
     * @param {tracking_historyDeleteManyArgs} args - Arguments to filter Tracking_histories to delete.
     * @example
     * // Delete a few Tracking_histories
     * const { count } = await prisma.tracking_history.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends tracking_historyDeleteManyArgs>(args?: SelectSubset<T, tracking_historyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tracking_histories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tracking_historyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tracking_histories
     * const tracking_history = await prisma.tracking_history.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends tracking_historyUpdateManyArgs>(args: SelectSubset<T, tracking_historyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Tracking_history.
     * @param {tracking_historyUpsertArgs} args - Arguments to update or create a Tracking_history.
     * @example
     * // Update or create a Tracking_history
     * const tracking_history = await prisma.tracking_history.upsert({
     *   create: {
     *     // ... data to create a Tracking_history
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Tracking_history we want to update
     *   }
     * })
     */
    upsert<T extends tracking_historyUpsertArgs>(args: SelectSubset<T, tracking_historyUpsertArgs<ExtArgs>>): Prisma__tracking_historyClient<$Result.GetResult<Prisma.$tracking_historyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Tracking_histories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tracking_historyCountArgs} args - Arguments to filter Tracking_histories to count.
     * @example
     * // Count the number of Tracking_histories
     * const count = await prisma.tracking_history.count({
     *   where: {
     *     // ... the filter for the Tracking_histories we want to count
     *   }
     * })
    **/
    count<T extends tracking_historyCountArgs>(
      args?: Subset<T, tracking_historyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Tracking_historyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Tracking_history.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Tracking_historyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Tracking_historyAggregateArgs>(args: Subset<T, Tracking_historyAggregateArgs>): Prisma.PrismaPromise<GetTracking_historyAggregateType<T>>

    /**
     * Group by Tracking_history.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tracking_historyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends tracking_historyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: tracking_historyGroupByArgs['orderBy'] }
        : { orderBy?: tracking_historyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, tracking_historyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTracking_historyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the tracking_history model
   */
  readonly fields: tracking_historyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for tracking_history.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__tracking_historyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    franchise<T extends tracking_history$franchiseArgs<ExtArgs> = {}>(args?: Subset<T, tracking_history$franchiseArgs<ExtArgs>>): Prisma__franchiseClient<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    member<T extends memberDefaultArgs<ExtArgs> = {}>(args?: Subset<T, memberDefaultArgs<ExtArgs>>): Prisma__memberClient<$Result.GetResult<Prisma.$memberPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    medium<T extends tracking_history$mediumArgs<ExtArgs> = {}>(args?: Subset<T, tracking_history$mediumArgs<ExtArgs>>): Prisma__mediumClient<$Result.GetResult<Prisma.$mediumPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    merchant<T extends tracking_history$merchantArgs<ExtArgs> = {}>(args?: Subset<T, tracking_history$merchantArgs<ExtArgs>>): Prisma__merchantClient<$Result.GetResult<Prisma.$merchantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    lecture<T extends lectureDefaultArgs<ExtArgs> = {}>(args?: Subset<T, lectureDefaultArgs<ExtArgs>>): Prisma__lectureClient<$Result.GetResult<Prisma.$lecturePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the tracking_history model
   */
  interface tracking_historyFieldRefs {
    readonly id: FieldRef<"tracking_history", 'String'>
    readonly created_at: FieldRef<"tracking_history", 'DateTime'>
    readonly created_by: FieldRef<"tracking_history", 'String'>
    readonly updated_at: FieldRef<"tracking_history", 'DateTime'>
    readonly updated_by: FieldRef<"tracking_history", 'String'>
    readonly inflow_url: FieldRef<"tracking_history", 'String'>
    readonly ip: FieldRef<"tracking_history", 'String'>
    readonly parameter_name: FieldRef<"tracking_history", 'String'>
    readonly franchise_id: FieldRef<"tracking_history", 'String'>
    readonly lecture_id: FieldRef<"tracking_history", 'String'>
    readonly medium_id: FieldRef<"tracking_history", 'String'>
    readonly member_id: FieldRef<"tracking_history", 'String'>
    readonly merchant_id: FieldRef<"tracking_history", 'String'>
  }
    

  // Custom InputTypes
  /**
   * tracking_history findUnique
   */
  export type tracking_historyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking_history
     */
    select?: tracking_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking_history
     */
    omit?: tracking_historyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tracking_historyInclude<ExtArgs> | null
    /**
     * Filter, which tracking_history to fetch.
     */
    where: tracking_historyWhereUniqueInput
  }

  /**
   * tracking_history findUniqueOrThrow
   */
  export type tracking_historyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking_history
     */
    select?: tracking_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking_history
     */
    omit?: tracking_historyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tracking_historyInclude<ExtArgs> | null
    /**
     * Filter, which tracking_history to fetch.
     */
    where: tracking_historyWhereUniqueInput
  }

  /**
   * tracking_history findFirst
   */
  export type tracking_historyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking_history
     */
    select?: tracking_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking_history
     */
    omit?: tracking_historyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tracking_historyInclude<ExtArgs> | null
    /**
     * Filter, which tracking_history to fetch.
     */
    where?: tracking_historyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tracking_histories to fetch.
     */
    orderBy?: tracking_historyOrderByWithRelationInput | tracking_historyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for tracking_histories.
     */
    cursor?: tracking_historyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tracking_histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tracking_histories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of tracking_histories.
     */
    distinct?: Tracking_historyScalarFieldEnum | Tracking_historyScalarFieldEnum[]
  }

  /**
   * tracking_history findFirstOrThrow
   */
  export type tracking_historyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking_history
     */
    select?: tracking_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking_history
     */
    omit?: tracking_historyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tracking_historyInclude<ExtArgs> | null
    /**
     * Filter, which tracking_history to fetch.
     */
    where?: tracking_historyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tracking_histories to fetch.
     */
    orderBy?: tracking_historyOrderByWithRelationInput | tracking_historyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for tracking_histories.
     */
    cursor?: tracking_historyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tracking_histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tracking_histories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of tracking_histories.
     */
    distinct?: Tracking_historyScalarFieldEnum | Tracking_historyScalarFieldEnum[]
  }

  /**
   * tracking_history findMany
   */
  export type tracking_historyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking_history
     */
    select?: tracking_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking_history
     */
    omit?: tracking_historyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tracking_historyInclude<ExtArgs> | null
    /**
     * Filter, which tracking_histories to fetch.
     */
    where?: tracking_historyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tracking_histories to fetch.
     */
    orderBy?: tracking_historyOrderByWithRelationInput | tracking_historyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing tracking_histories.
     */
    cursor?: tracking_historyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tracking_histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tracking_histories.
     */
    skip?: number
    distinct?: Tracking_historyScalarFieldEnum | Tracking_historyScalarFieldEnum[]
  }

  /**
   * tracking_history create
   */
  export type tracking_historyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking_history
     */
    select?: tracking_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking_history
     */
    omit?: tracking_historyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tracking_historyInclude<ExtArgs> | null
    /**
     * The data needed to create a tracking_history.
     */
    data: XOR<tracking_historyCreateInput, tracking_historyUncheckedCreateInput>
  }

  /**
   * tracking_history createMany
   */
  export type tracking_historyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many tracking_histories.
     */
    data: tracking_historyCreateManyInput | tracking_historyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * tracking_history update
   */
  export type tracking_historyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking_history
     */
    select?: tracking_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking_history
     */
    omit?: tracking_historyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tracking_historyInclude<ExtArgs> | null
    /**
     * The data needed to update a tracking_history.
     */
    data: XOR<tracking_historyUpdateInput, tracking_historyUncheckedUpdateInput>
    /**
     * Choose, which tracking_history to update.
     */
    where: tracking_historyWhereUniqueInput
  }

  /**
   * tracking_history updateMany
   */
  export type tracking_historyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update tracking_histories.
     */
    data: XOR<tracking_historyUpdateManyMutationInput, tracking_historyUncheckedUpdateManyInput>
    /**
     * Filter which tracking_histories to update
     */
    where?: tracking_historyWhereInput
    /**
     * Limit how many tracking_histories to update.
     */
    limit?: number
  }

  /**
   * tracking_history upsert
   */
  export type tracking_historyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking_history
     */
    select?: tracking_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking_history
     */
    omit?: tracking_historyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tracking_historyInclude<ExtArgs> | null
    /**
     * The filter to search for the tracking_history to update in case it exists.
     */
    where: tracking_historyWhereUniqueInput
    /**
     * In case the tracking_history found by the `where` argument doesn't exist, create a new tracking_history with this data.
     */
    create: XOR<tracking_historyCreateInput, tracking_historyUncheckedCreateInput>
    /**
     * In case the tracking_history was found with the provided `where` argument, update it with this data.
     */
    update: XOR<tracking_historyUpdateInput, tracking_historyUncheckedUpdateInput>
  }

  /**
   * tracking_history delete
   */
  export type tracking_historyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking_history
     */
    select?: tracking_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking_history
     */
    omit?: tracking_historyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tracking_historyInclude<ExtArgs> | null
    /**
     * Filter which tracking_history to delete.
     */
    where: tracking_historyWhereUniqueInput
  }

  /**
   * tracking_history deleteMany
   */
  export type tracking_historyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which tracking_histories to delete
     */
    where?: tracking_historyWhereInput
    /**
     * Limit how many tracking_histories to delete.
     */
    limit?: number
  }

  /**
   * tracking_history.franchise
   */
  export type tracking_history$franchiseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    where?: franchiseWhereInput
  }

  /**
   * tracking_history.medium
   */
  export type tracking_history$mediumArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medium
     */
    select?: mediumSelect<ExtArgs> | null
    /**
     * Omit specific fields from the medium
     */
    omit?: mediumOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: mediumInclude<ExtArgs> | null
    where?: mediumWhereInput
  }

  /**
   * tracking_history.merchant
   */
  export type tracking_history$merchantArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the merchant
     */
    select?: merchantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the merchant
     */
    omit?: merchantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: merchantInclude<ExtArgs> | null
    where?: merchantWhereInput
  }

  /**
   * tracking_history without action
   */
  export type tracking_historyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tracking_history
     */
    select?: tracking_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the tracking_history
     */
    omit?: tracking_historyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tracking_historyInclude<ExtArgs> | null
  }


  /**
   * Model upload_file
   */

  export type AggregateUpload_file = {
    _count: Upload_fileCountAggregateOutputType | null
    _avg: Upload_fileAvgAggregateOutputType | null
    _sum: Upload_fileSumAggregateOutputType | null
    _min: Upload_fileMinAggregateOutputType | null
    _max: Upload_fileMaxAggregateOutputType | null
  }

  export type Upload_fileAvgAggregateOutputType = {
    file_size: number | null
  }

  export type Upload_fileSumAggregateOutputType = {
    file_size: bigint | null
  }

  export type Upload_fileMinAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    file_path: string | null
    file_size: bigint | null
    file_type: string | null
    original_file_name: string | null
    stored_file_name: string | null
  }

  export type Upload_fileMaxAggregateOutputType = {
    id: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    file_path: string | null
    file_size: bigint | null
    file_type: string | null
    original_file_name: string | null
    stored_file_name: string | null
  }

  export type Upload_fileCountAggregateOutputType = {
    id: number
    created_at: number
    created_by: number
    updated_at: number
    updated_by: number
    file_path: number
    file_size: number
    file_type: number
    original_file_name: number
    stored_file_name: number
    _all: number
  }


  export type Upload_fileAvgAggregateInputType = {
    file_size?: true
  }

  export type Upload_fileSumAggregateInputType = {
    file_size?: true
  }

  export type Upload_fileMinAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    file_path?: true
    file_size?: true
    file_type?: true
    original_file_name?: true
    stored_file_name?: true
  }

  export type Upload_fileMaxAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    file_path?: true
    file_size?: true
    file_type?: true
    original_file_name?: true
    stored_file_name?: true
  }

  export type Upload_fileCountAggregateInputType = {
    id?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    file_path?: true
    file_size?: true
    file_type?: true
    original_file_name?: true
    stored_file_name?: true
    _all?: true
  }

  export type Upload_fileAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which upload_file to aggregate.
     */
    where?: upload_fileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of upload_files to fetch.
     */
    orderBy?: upload_fileOrderByWithRelationInput | upload_fileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: upload_fileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` upload_files from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` upload_files.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned upload_files
    **/
    _count?: true | Upload_fileCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Upload_fileAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Upload_fileSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Upload_fileMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Upload_fileMaxAggregateInputType
  }

  export type GetUpload_fileAggregateType<T extends Upload_fileAggregateArgs> = {
        [P in keyof T & keyof AggregateUpload_file]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUpload_file[P]>
      : GetScalarType<T[P], AggregateUpload_file[P]>
  }




  export type upload_fileGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: upload_fileWhereInput
    orderBy?: upload_fileOrderByWithAggregationInput | upload_fileOrderByWithAggregationInput[]
    by: Upload_fileScalarFieldEnum[] | Upload_fileScalarFieldEnum
    having?: upload_fileScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Upload_fileCountAggregateInputType | true
    _avg?: Upload_fileAvgAggregateInputType
    _sum?: Upload_fileSumAggregateInputType
    _min?: Upload_fileMinAggregateInputType
    _max?: Upload_fileMaxAggregateInputType
  }

  export type Upload_fileGroupByOutputType = {
    id: string
    created_at: Date
    created_by: string
    updated_at: Date | null
    updated_by: string | null
    file_path: string | null
    file_size: bigint | null
    file_type: string | null
    original_file_name: string | null
    stored_file_name: string | null
    _count: Upload_fileCountAggregateOutputType | null
    _avg: Upload_fileAvgAggregateOutputType | null
    _sum: Upload_fileSumAggregateOutputType | null
    _min: Upload_fileMinAggregateOutputType | null
    _max: Upload_fileMaxAggregateOutputType | null
  }

  type GetUpload_fileGroupByPayload<T extends upload_fileGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Upload_fileGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Upload_fileGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Upload_fileGroupByOutputType[P]>
            : GetScalarType<T[P], Upload_fileGroupByOutputType[P]>
        }
      >
    >


  export type upload_fileSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    file_path?: boolean
    file_size?: boolean
    file_type?: boolean
    original_file_name?: boolean
    stored_file_name?: boolean
    franchise?: boolean | upload_file$franchiseArgs<ExtArgs>
    _count?: boolean | Upload_fileCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["upload_file"]>



  export type upload_fileSelectScalar = {
    id?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    file_path?: boolean
    file_size?: boolean
    file_type?: boolean
    original_file_name?: boolean
    stored_file_name?: boolean
  }

  export type upload_fileOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "created_at" | "created_by" | "updated_at" | "updated_by" | "file_path" | "file_size" | "file_type" | "original_file_name" | "stored_file_name", ExtArgs["result"]["upload_file"]>
  export type upload_fileInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | upload_file$franchiseArgs<ExtArgs>
    _count?: boolean | Upload_fileCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $upload_filePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "upload_file"
    objects: {
      franchise: Prisma.$franchisePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      created_at: Date
      created_by: string
      updated_at: Date | null
      updated_by: string | null
      file_path: string | null
      file_size: bigint | null
      file_type: string | null
      original_file_name: string | null
      stored_file_name: string | null
    }, ExtArgs["result"]["upload_file"]>
    composites: {}
  }

  type upload_fileGetPayload<S extends boolean | null | undefined | upload_fileDefaultArgs> = $Result.GetResult<Prisma.$upload_filePayload, S>

  type upload_fileCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<upload_fileFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Upload_fileCountAggregateInputType | true
    }

  export interface upload_fileDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['upload_file'], meta: { name: 'upload_file' } }
    /**
     * Find zero or one Upload_file that matches the filter.
     * @param {upload_fileFindUniqueArgs} args - Arguments to find a Upload_file
     * @example
     * // Get one Upload_file
     * const upload_file = await prisma.upload_file.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends upload_fileFindUniqueArgs>(args: SelectSubset<T, upload_fileFindUniqueArgs<ExtArgs>>): Prisma__upload_fileClient<$Result.GetResult<Prisma.$upload_filePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Upload_file that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {upload_fileFindUniqueOrThrowArgs} args - Arguments to find a Upload_file
     * @example
     * // Get one Upload_file
     * const upload_file = await prisma.upload_file.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends upload_fileFindUniqueOrThrowArgs>(args: SelectSubset<T, upload_fileFindUniqueOrThrowArgs<ExtArgs>>): Prisma__upload_fileClient<$Result.GetResult<Prisma.$upload_filePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Upload_file that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {upload_fileFindFirstArgs} args - Arguments to find a Upload_file
     * @example
     * // Get one Upload_file
     * const upload_file = await prisma.upload_file.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends upload_fileFindFirstArgs>(args?: SelectSubset<T, upload_fileFindFirstArgs<ExtArgs>>): Prisma__upload_fileClient<$Result.GetResult<Prisma.$upload_filePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Upload_file that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {upload_fileFindFirstOrThrowArgs} args - Arguments to find a Upload_file
     * @example
     * // Get one Upload_file
     * const upload_file = await prisma.upload_file.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends upload_fileFindFirstOrThrowArgs>(args?: SelectSubset<T, upload_fileFindFirstOrThrowArgs<ExtArgs>>): Prisma__upload_fileClient<$Result.GetResult<Prisma.$upload_filePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Upload_files that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {upload_fileFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Upload_files
     * const upload_files = await prisma.upload_file.findMany()
     * 
     * // Get first 10 Upload_files
     * const upload_files = await prisma.upload_file.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const upload_fileWithIdOnly = await prisma.upload_file.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends upload_fileFindManyArgs>(args?: SelectSubset<T, upload_fileFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$upload_filePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Upload_file.
     * @param {upload_fileCreateArgs} args - Arguments to create a Upload_file.
     * @example
     * // Create one Upload_file
     * const Upload_file = await prisma.upload_file.create({
     *   data: {
     *     // ... data to create a Upload_file
     *   }
     * })
     * 
     */
    create<T extends upload_fileCreateArgs>(args: SelectSubset<T, upload_fileCreateArgs<ExtArgs>>): Prisma__upload_fileClient<$Result.GetResult<Prisma.$upload_filePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Upload_files.
     * @param {upload_fileCreateManyArgs} args - Arguments to create many Upload_files.
     * @example
     * // Create many Upload_files
     * const upload_file = await prisma.upload_file.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends upload_fileCreateManyArgs>(args?: SelectSubset<T, upload_fileCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Upload_file.
     * @param {upload_fileDeleteArgs} args - Arguments to delete one Upload_file.
     * @example
     * // Delete one Upload_file
     * const Upload_file = await prisma.upload_file.delete({
     *   where: {
     *     // ... filter to delete one Upload_file
     *   }
     * })
     * 
     */
    delete<T extends upload_fileDeleteArgs>(args: SelectSubset<T, upload_fileDeleteArgs<ExtArgs>>): Prisma__upload_fileClient<$Result.GetResult<Prisma.$upload_filePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Upload_file.
     * @param {upload_fileUpdateArgs} args - Arguments to update one Upload_file.
     * @example
     * // Update one Upload_file
     * const upload_file = await prisma.upload_file.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends upload_fileUpdateArgs>(args: SelectSubset<T, upload_fileUpdateArgs<ExtArgs>>): Prisma__upload_fileClient<$Result.GetResult<Prisma.$upload_filePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Upload_files.
     * @param {upload_fileDeleteManyArgs} args - Arguments to filter Upload_files to delete.
     * @example
     * // Delete a few Upload_files
     * const { count } = await prisma.upload_file.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends upload_fileDeleteManyArgs>(args?: SelectSubset<T, upload_fileDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Upload_files.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {upload_fileUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Upload_files
     * const upload_file = await prisma.upload_file.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends upload_fileUpdateManyArgs>(args: SelectSubset<T, upload_fileUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Upload_file.
     * @param {upload_fileUpsertArgs} args - Arguments to update or create a Upload_file.
     * @example
     * // Update or create a Upload_file
     * const upload_file = await prisma.upload_file.upsert({
     *   create: {
     *     // ... data to create a Upload_file
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Upload_file we want to update
     *   }
     * })
     */
    upsert<T extends upload_fileUpsertArgs>(args: SelectSubset<T, upload_fileUpsertArgs<ExtArgs>>): Prisma__upload_fileClient<$Result.GetResult<Prisma.$upload_filePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Upload_files.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {upload_fileCountArgs} args - Arguments to filter Upload_files to count.
     * @example
     * // Count the number of Upload_files
     * const count = await prisma.upload_file.count({
     *   where: {
     *     // ... the filter for the Upload_files we want to count
     *   }
     * })
    **/
    count<T extends upload_fileCountArgs>(
      args?: Subset<T, upload_fileCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Upload_fileCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Upload_file.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Upload_fileAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Upload_fileAggregateArgs>(args: Subset<T, Upload_fileAggregateArgs>): Prisma.PrismaPromise<GetUpload_fileAggregateType<T>>

    /**
     * Group by Upload_file.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {upload_fileGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends upload_fileGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: upload_fileGroupByArgs['orderBy'] }
        : { orderBy?: upload_fileGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, upload_fileGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUpload_fileGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the upload_file model
   */
  readonly fields: upload_fileFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for upload_file.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__upload_fileClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    franchise<T extends upload_file$franchiseArgs<ExtArgs> = {}>(args?: Subset<T, upload_file$franchiseArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$franchisePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the upload_file model
   */
  interface upload_fileFieldRefs {
    readonly id: FieldRef<"upload_file", 'String'>
    readonly created_at: FieldRef<"upload_file", 'DateTime'>
    readonly created_by: FieldRef<"upload_file", 'String'>
    readonly updated_at: FieldRef<"upload_file", 'DateTime'>
    readonly updated_by: FieldRef<"upload_file", 'String'>
    readonly file_path: FieldRef<"upload_file", 'String'>
    readonly file_size: FieldRef<"upload_file", 'BigInt'>
    readonly file_type: FieldRef<"upload_file", 'String'>
    readonly original_file_name: FieldRef<"upload_file", 'String'>
    readonly stored_file_name: FieldRef<"upload_file", 'String'>
  }
    

  // Custom InputTypes
  /**
   * upload_file findUnique
   */
  export type upload_fileFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the upload_file
     */
    select?: upload_fileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the upload_file
     */
    omit?: upload_fileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: upload_fileInclude<ExtArgs> | null
    /**
     * Filter, which upload_file to fetch.
     */
    where: upload_fileWhereUniqueInput
  }

  /**
   * upload_file findUniqueOrThrow
   */
  export type upload_fileFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the upload_file
     */
    select?: upload_fileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the upload_file
     */
    omit?: upload_fileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: upload_fileInclude<ExtArgs> | null
    /**
     * Filter, which upload_file to fetch.
     */
    where: upload_fileWhereUniqueInput
  }

  /**
   * upload_file findFirst
   */
  export type upload_fileFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the upload_file
     */
    select?: upload_fileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the upload_file
     */
    omit?: upload_fileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: upload_fileInclude<ExtArgs> | null
    /**
     * Filter, which upload_file to fetch.
     */
    where?: upload_fileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of upload_files to fetch.
     */
    orderBy?: upload_fileOrderByWithRelationInput | upload_fileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for upload_files.
     */
    cursor?: upload_fileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` upload_files from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` upload_files.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of upload_files.
     */
    distinct?: Upload_fileScalarFieldEnum | Upload_fileScalarFieldEnum[]
  }

  /**
   * upload_file findFirstOrThrow
   */
  export type upload_fileFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the upload_file
     */
    select?: upload_fileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the upload_file
     */
    omit?: upload_fileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: upload_fileInclude<ExtArgs> | null
    /**
     * Filter, which upload_file to fetch.
     */
    where?: upload_fileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of upload_files to fetch.
     */
    orderBy?: upload_fileOrderByWithRelationInput | upload_fileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for upload_files.
     */
    cursor?: upload_fileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` upload_files from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` upload_files.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of upload_files.
     */
    distinct?: Upload_fileScalarFieldEnum | Upload_fileScalarFieldEnum[]
  }

  /**
   * upload_file findMany
   */
  export type upload_fileFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the upload_file
     */
    select?: upload_fileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the upload_file
     */
    omit?: upload_fileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: upload_fileInclude<ExtArgs> | null
    /**
     * Filter, which upload_files to fetch.
     */
    where?: upload_fileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of upload_files to fetch.
     */
    orderBy?: upload_fileOrderByWithRelationInput | upload_fileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing upload_files.
     */
    cursor?: upload_fileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` upload_files from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` upload_files.
     */
    skip?: number
    distinct?: Upload_fileScalarFieldEnum | Upload_fileScalarFieldEnum[]
  }

  /**
   * upload_file create
   */
  export type upload_fileCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the upload_file
     */
    select?: upload_fileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the upload_file
     */
    omit?: upload_fileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: upload_fileInclude<ExtArgs> | null
    /**
     * The data needed to create a upload_file.
     */
    data: XOR<upload_fileCreateInput, upload_fileUncheckedCreateInput>
  }

  /**
   * upload_file createMany
   */
  export type upload_fileCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many upload_files.
     */
    data: upload_fileCreateManyInput | upload_fileCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * upload_file update
   */
  export type upload_fileUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the upload_file
     */
    select?: upload_fileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the upload_file
     */
    omit?: upload_fileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: upload_fileInclude<ExtArgs> | null
    /**
     * The data needed to update a upload_file.
     */
    data: XOR<upload_fileUpdateInput, upload_fileUncheckedUpdateInput>
    /**
     * Choose, which upload_file to update.
     */
    where: upload_fileWhereUniqueInput
  }

  /**
   * upload_file updateMany
   */
  export type upload_fileUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update upload_files.
     */
    data: XOR<upload_fileUpdateManyMutationInput, upload_fileUncheckedUpdateManyInput>
    /**
     * Filter which upload_files to update
     */
    where?: upload_fileWhereInput
    /**
     * Limit how many upload_files to update.
     */
    limit?: number
  }

  /**
   * upload_file upsert
   */
  export type upload_fileUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the upload_file
     */
    select?: upload_fileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the upload_file
     */
    omit?: upload_fileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: upload_fileInclude<ExtArgs> | null
    /**
     * The filter to search for the upload_file to update in case it exists.
     */
    where: upload_fileWhereUniqueInput
    /**
     * In case the upload_file found by the `where` argument doesn't exist, create a new upload_file with this data.
     */
    create: XOR<upload_fileCreateInput, upload_fileUncheckedCreateInput>
    /**
     * In case the upload_file was found with the provided `where` argument, update it with this data.
     */
    update: XOR<upload_fileUpdateInput, upload_fileUncheckedUpdateInput>
  }

  /**
   * upload_file delete
   */
  export type upload_fileDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the upload_file
     */
    select?: upload_fileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the upload_file
     */
    omit?: upload_fileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: upload_fileInclude<ExtArgs> | null
    /**
     * Filter which upload_file to delete.
     */
    where: upload_fileWhereUniqueInput
  }

  /**
   * upload_file deleteMany
   */
  export type upload_fileDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which upload_files to delete
     */
    where?: upload_fileWhereInput
    /**
     * Limit how many upload_files to delete.
     */
    limit?: number
  }

  /**
   * upload_file.franchise
   */
  export type upload_file$franchiseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the franchise
     */
    select?: franchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the franchise
     */
    omit?: franchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: franchiseInclude<ExtArgs> | null
    where?: franchiseWhereInput
    orderBy?: franchiseOrderByWithRelationInput | franchiseOrderByWithRelationInput[]
    cursor?: franchiseWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FranchiseScalarFieldEnum | FranchiseScalarFieldEnum[]
  }

  /**
   * upload_file without action
   */
  export type upload_fileDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the upload_file
     */
    select?: upload_fileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the upload_file
     */
    omit?: upload_fileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: upload_fileInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const CustomerScalarFieldEnum: {
    id: 'id',
    created_at: 'created_at',
    created_by: 'created_by',
    updated_at: 'updated_at',
    updated_by: 'updated_by',
    login_id: 'login_id',
    login_pw: 'login_pw',
    name: 'name',
    role: 'role',
    tel_no: 'tel_no',
    franchise_id: 'franchise_id'
  };

  export type CustomerScalarFieldEnum = (typeof CustomerScalarFieldEnum)[keyof typeof CustomerScalarFieldEnum]


  export const Customer_permissionScalarFieldEnum: {
    id: 'id',
    created_at: 'created_at',
    created_by: 'created_by',
    updated_at: 'updated_at',
    updated_by: 'updated_by',
    customer_id: 'customer_id'
  };

  export type Customer_permissionScalarFieldEnum = (typeof Customer_permissionScalarFieldEnum)[keyof typeof Customer_permissionScalarFieldEnum]


  export const Customer_resource_permissionScalarFieldEnum: {
    id: 'id',
    created_at: 'created_at',
    created_by: 'created_by',
    updated_at: 'updated_at',
    updated_by: 'updated_by',
    resource_id: 'resource_id',
    resource_type: 'resource_type',
    customer_permission_id: 'customer_permission_id'
  };

  export type Customer_resource_permissionScalarFieldEnum = (typeof Customer_resource_permissionScalarFieldEnum)[keyof typeof Customer_resource_permissionScalarFieldEnum]


  export const FranchiseScalarFieldEnum: {
    id: 'id',
    created_at: 'created_at',
    created_by: 'created_by',
    updated_at: 'updated_at',
    updated_by: 'updated_by',
    company_name: 'company_name',
    logo_img: 'logo_img'
  };

  export type FranchiseScalarFieldEnum = (typeof FranchiseScalarFieldEnum)[keyof typeof FranchiseScalarFieldEnum]


  export const LectureScalarFieldEnum: {
    id: 'id',
    created_at: 'created_at',
    created_by: 'created_by',
    updated_at: 'updated_at',
    updated_by: 'updated_by',
    is_paid: 'is_paid',
    landing_url: 'landing_url',
    name: 'name',
    franchise_id: 'franchise_id',
    teacher_id: 'teacher_id'
  };

  export type LectureScalarFieldEnum = (typeof LectureScalarFieldEnum)[keyof typeof LectureScalarFieldEnum]


  export const MediumScalarFieldEnum: {
    id: 'id',
    created_at: 'created_at',
    created_by: 'created_by',
    updated_at: 'updated_at',
    updated_by: 'updated_by',
    name: 'name',
    franchise_id: 'franchise_id'
  };

  export type MediumScalarFieldEnum = (typeof MediumScalarFieldEnum)[keyof typeof MediumScalarFieldEnum]


  export const MemberScalarFieldEnum: {
    id: 'id',
    created_at: 'created_at',
    created_by: 'created_by',
    updated_at: 'updated_at',
    updated_by: 'updated_by',
    billing_phone: 'billing_phone',
    first_name: 'first_name',
    franchise_id: 'franchise_id'
  };

  export type MemberScalarFieldEnum = (typeof MemberScalarFieldEnum)[keyof typeof MemberScalarFieldEnum]


  export const MerchantScalarFieldEnum: {
    id: 'id',
    created_at: 'created_at',
    created_by: 'created_by',
    updated_at: 'updated_at',
    updated_by: 'updated_by',
    name: 'name',
    franchise_id: 'franchise_id'
  };

  export type MerchantScalarFieldEnum = (typeof MerchantScalarFieldEnum)[keyof typeof MerchantScalarFieldEnum]


  export const TeacherScalarFieldEnum: {
    id: 'id',
    created_at: 'created_at',
    created_by: 'created_by',
    updated_at: 'updated_at',
    updated_by: 'updated_by',
    name: 'name',
    franchise_id: 'franchise_id'
  };

  export type TeacherScalarFieldEnum = (typeof TeacherScalarFieldEnum)[keyof typeof TeacherScalarFieldEnum]


  export const TrackingScalarFieldEnum: {
    id: 'id',
    created_at: 'created_at',
    created_by: 'created_by',
    updated_at: 'updated_at',
    updated_by: 'updated_by',
    ad_cost: 'ad_cost',
    parameter_name: 'parameter_name',
    franchise_id: 'franchise_id',
    lecture_id: 'lecture_id',
    medium_id: 'medium_id',
    merchant_id: 'merchant_id',
    published_at: 'published_at'
  };

  export type TrackingScalarFieldEnum = (typeof TrackingScalarFieldEnum)[keyof typeof TrackingScalarFieldEnum]


  export const Tracking_historyScalarFieldEnum: {
    id: 'id',
    created_at: 'created_at',
    created_by: 'created_by',
    updated_at: 'updated_at',
    updated_by: 'updated_by',
    inflow_url: 'inflow_url',
    ip: 'ip',
    parameter_name: 'parameter_name',
    franchise_id: 'franchise_id',
    lecture_id: 'lecture_id',
    medium_id: 'medium_id',
    member_id: 'member_id',
    merchant_id: 'merchant_id'
  };

  export type Tracking_historyScalarFieldEnum = (typeof Tracking_historyScalarFieldEnum)[keyof typeof Tracking_historyScalarFieldEnum]


  export const Upload_fileScalarFieldEnum: {
    id: 'id',
    created_at: 'created_at',
    created_by: 'created_by',
    updated_at: 'updated_at',
    updated_by: 'updated_by',
    file_path: 'file_path',
    file_size: 'file_size',
    file_type: 'file_type',
    original_file_name: 'original_file_name',
    stored_file_name: 'stored_file_name'
  };

  export type Upload_fileScalarFieldEnum = (typeof Upload_fileScalarFieldEnum)[keyof typeof Upload_fileScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const customerOrderByRelevanceFieldEnum: {
    id: 'id',
    created_by: 'created_by',
    updated_by: 'updated_by',
    login_id: 'login_id',
    login_pw: 'login_pw',
    name: 'name',
    role: 'role',
    tel_no: 'tel_no',
    franchise_id: 'franchise_id'
  };

  export type customerOrderByRelevanceFieldEnum = (typeof customerOrderByRelevanceFieldEnum)[keyof typeof customerOrderByRelevanceFieldEnum]


  export const customer_permissionOrderByRelevanceFieldEnum: {
    id: 'id',
    created_by: 'created_by',
    updated_by: 'updated_by',
    customer_id: 'customer_id'
  };

  export type customer_permissionOrderByRelevanceFieldEnum = (typeof customer_permissionOrderByRelevanceFieldEnum)[keyof typeof customer_permissionOrderByRelevanceFieldEnum]


  export const customer_resource_permissionOrderByRelevanceFieldEnum: {
    id: 'id',
    created_by: 'created_by',
    updated_by: 'updated_by',
    resource_id: 'resource_id',
    customer_permission_id: 'customer_permission_id'
  };

  export type customer_resource_permissionOrderByRelevanceFieldEnum = (typeof customer_resource_permissionOrderByRelevanceFieldEnum)[keyof typeof customer_resource_permissionOrderByRelevanceFieldEnum]


  export const franchiseOrderByRelevanceFieldEnum: {
    id: 'id',
    created_by: 'created_by',
    updated_by: 'updated_by',
    company_name: 'company_name',
    logo_img: 'logo_img'
  };

  export type franchiseOrderByRelevanceFieldEnum = (typeof franchiseOrderByRelevanceFieldEnum)[keyof typeof franchiseOrderByRelevanceFieldEnum]


  export const lectureOrderByRelevanceFieldEnum: {
    id: 'id',
    created_by: 'created_by',
    updated_by: 'updated_by',
    landing_url: 'landing_url',
    name: 'name',
    franchise_id: 'franchise_id',
    teacher_id: 'teacher_id'
  };

  export type lectureOrderByRelevanceFieldEnum = (typeof lectureOrderByRelevanceFieldEnum)[keyof typeof lectureOrderByRelevanceFieldEnum]


  export const mediumOrderByRelevanceFieldEnum: {
    id: 'id',
    created_by: 'created_by',
    updated_by: 'updated_by',
    name: 'name',
    franchise_id: 'franchise_id'
  };

  export type mediumOrderByRelevanceFieldEnum = (typeof mediumOrderByRelevanceFieldEnum)[keyof typeof mediumOrderByRelevanceFieldEnum]


  export const memberOrderByRelevanceFieldEnum: {
    id: 'id',
    created_by: 'created_by',
    updated_by: 'updated_by',
    billing_phone: 'billing_phone',
    first_name: 'first_name',
    franchise_id: 'franchise_id'
  };

  export type memberOrderByRelevanceFieldEnum = (typeof memberOrderByRelevanceFieldEnum)[keyof typeof memberOrderByRelevanceFieldEnum]


  export const merchantOrderByRelevanceFieldEnum: {
    id: 'id',
    created_by: 'created_by',
    updated_by: 'updated_by',
    name: 'name',
    franchise_id: 'franchise_id'
  };

  export type merchantOrderByRelevanceFieldEnum = (typeof merchantOrderByRelevanceFieldEnum)[keyof typeof merchantOrderByRelevanceFieldEnum]


  export const teacherOrderByRelevanceFieldEnum: {
    id: 'id',
    created_by: 'created_by',
    updated_by: 'updated_by',
    name: 'name',
    franchise_id: 'franchise_id'
  };

  export type teacherOrderByRelevanceFieldEnum = (typeof teacherOrderByRelevanceFieldEnum)[keyof typeof teacherOrderByRelevanceFieldEnum]


  export const trackingOrderByRelevanceFieldEnum: {
    id: 'id',
    created_by: 'created_by',
    updated_by: 'updated_by',
    parameter_name: 'parameter_name',
    franchise_id: 'franchise_id',
    lecture_id: 'lecture_id',
    medium_id: 'medium_id',
    merchant_id: 'merchant_id'
  };

  export type trackingOrderByRelevanceFieldEnum = (typeof trackingOrderByRelevanceFieldEnum)[keyof typeof trackingOrderByRelevanceFieldEnum]


  export const tracking_historyOrderByRelevanceFieldEnum: {
    id: 'id',
    created_by: 'created_by',
    updated_by: 'updated_by',
    inflow_url: 'inflow_url',
    ip: 'ip',
    parameter_name: 'parameter_name',
    franchise_id: 'franchise_id',
    lecture_id: 'lecture_id',
    medium_id: 'medium_id',
    member_id: 'member_id',
    merchant_id: 'merchant_id'
  };

  export type tracking_historyOrderByRelevanceFieldEnum = (typeof tracking_historyOrderByRelevanceFieldEnum)[keyof typeof tracking_historyOrderByRelevanceFieldEnum]


  export const upload_fileOrderByRelevanceFieldEnum: {
    id: 'id',
    created_by: 'created_by',
    updated_by: 'updated_by',
    file_path: 'file_path',
    file_type: 'file_type',
    original_file_name: 'original_file_name',
    stored_file_name: 'stored_file_name'
  };

  export type upload_fileOrderByRelevanceFieldEnum = (typeof upload_fileOrderByRelevanceFieldEnum)[keyof typeof upload_fileOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'customer_resource_permission_resource_type'
   */
  export type Enumcustomer_resource_permission_resource_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'customer_resource_permission_resource_type'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type customerWhereInput = {
    AND?: customerWhereInput | customerWhereInput[]
    OR?: customerWhereInput[]
    NOT?: customerWhereInput | customerWhereInput[]
    id?: StringFilter<"customer"> | string
    created_at?: DateTimeFilter<"customer"> | Date | string
    created_by?: StringFilter<"customer"> | string
    updated_at?: DateTimeNullableFilter<"customer"> | Date | string | null
    updated_by?: StringNullableFilter<"customer"> | string | null
    login_id?: StringFilter<"customer"> | string
    login_pw?: StringNullableFilter<"customer"> | string | null
    name?: StringNullableFilter<"customer"> | string | null
    role?: StringNullableFilter<"customer"> | string | null
    tel_no?: StringNullableFilter<"customer"> | string | null
    franchise_id?: StringNullableFilter<"customer"> | string | null
    franchise?: XOR<FranchiseNullableScalarRelationFilter, franchiseWhereInput> | null
    customer_permission?: Customer_permissionListRelationFilter
  }

  export type customerOrderByWithRelationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    login_id?: SortOrder
    login_pw?: SortOrderInput | SortOrder
    name?: SortOrderInput | SortOrder
    role?: SortOrderInput | SortOrder
    tel_no?: SortOrderInput | SortOrder
    franchise_id?: SortOrderInput | SortOrder
    franchise?: franchiseOrderByWithRelationInput
    customer_permission?: customer_permissionOrderByRelationAggregateInput
    _relevance?: customerOrderByRelevanceInput
  }

  export type customerWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    login_id?: string
    AND?: customerWhereInput | customerWhereInput[]
    OR?: customerWhereInput[]
    NOT?: customerWhereInput | customerWhereInput[]
    created_at?: DateTimeFilter<"customer"> | Date | string
    created_by?: StringFilter<"customer"> | string
    updated_at?: DateTimeNullableFilter<"customer"> | Date | string | null
    updated_by?: StringNullableFilter<"customer"> | string | null
    login_pw?: StringNullableFilter<"customer"> | string | null
    name?: StringNullableFilter<"customer"> | string | null
    role?: StringNullableFilter<"customer"> | string | null
    tel_no?: StringNullableFilter<"customer"> | string | null
    franchise_id?: StringNullableFilter<"customer"> | string | null
    franchise?: XOR<FranchiseNullableScalarRelationFilter, franchiseWhereInput> | null
    customer_permission?: Customer_permissionListRelationFilter
  }, "id" | "login_id">

  export type customerOrderByWithAggregationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    login_id?: SortOrder
    login_pw?: SortOrderInput | SortOrder
    name?: SortOrderInput | SortOrder
    role?: SortOrderInput | SortOrder
    tel_no?: SortOrderInput | SortOrder
    franchise_id?: SortOrderInput | SortOrder
    _count?: customerCountOrderByAggregateInput
    _max?: customerMaxOrderByAggregateInput
    _min?: customerMinOrderByAggregateInput
  }

  export type customerScalarWhereWithAggregatesInput = {
    AND?: customerScalarWhereWithAggregatesInput | customerScalarWhereWithAggregatesInput[]
    OR?: customerScalarWhereWithAggregatesInput[]
    NOT?: customerScalarWhereWithAggregatesInput | customerScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"customer"> | string
    created_at?: DateTimeWithAggregatesFilter<"customer"> | Date | string
    created_by?: StringWithAggregatesFilter<"customer"> | string
    updated_at?: DateTimeNullableWithAggregatesFilter<"customer"> | Date | string | null
    updated_by?: StringNullableWithAggregatesFilter<"customer"> | string | null
    login_id?: StringWithAggregatesFilter<"customer"> | string
    login_pw?: StringNullableWithAggregatesFilter<"customer"> | string | null
    name?: StringNullableWithAggregatesFilter<"customer"> | string | null
    role?: StringNullableWithAggregatesFilter<"customer"> | string | null
    tel_no?: StringNullableWithAggregatesFilter<"customer"> | string | null
    franchise_id?: StringNullableWithAggregatesFilter<"customer"> | string | null
  }

  export type customer_permissionWhereInput = {
    AND?: customer_permissionWhereInput | customer_permissionWhereInput[]
    OR?: customer_permissionWhereInput[]
    NOT?: customer_permissionWhereInput | customer_permissionWhereInput[]
    id?: StringFilter<"customer_permission"> | string
    created_at?: DateTimeFilter<"customer_permission"> | Date | string
    created_by?: StringFilter<"customer_permission"> | string
    updated_at?: DateTimeNullableFilter<"customer_permission"> | Date | string | null
    updated_by?: StringNullableFilter<"customer_permission"> | string | null
    customer_id?: StringNullableFilter<"customer_permission"> | string | null
    customer?: XOR<CustomerNullableScalarRelationFilter, customerWhereInput> | null
    customer_resource_permission?: Customer_resource_permissionListRelationFilter
  }

  export type customer_permissionOrderByWithRelationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    customer_id?: SortOrderInput | SortOrder
    customer?: customerOrderByWithRelationInput
    customer_resource_permission?: customer_resource_permissionOrderByRelationAggregateInput
    _relevance?: customer_permissionOrderByRelevanceInput
  }

  export type customer_permissionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: customer_permissionWhereInput | customer_permissionWhereInput[]
    OR?: customer_permissionWhereInput[]
    NOT?: customer_permissionWhereInput | customer_permissionWhereInput[]
    created_at?: DateTimeFilter<"customer_permission"> | Date | string
    created_by?: StringFilter<"customer_permission"> | string
    updated_at?: DateTimeNullableFilter<"customer_permission"> | Date | string | null
    updated_by?: StringNullableFilter<"customer_permission"> | string | null
    customer_id?: StringNullableFilter<"customer_permission"> | string | null
    customer?: XOR<CustomerNullableScalarRelationFilter, customerWhereInput> | null
    customer_resource_permission?: Customer_resource_permissionListRelationFilter
  }, "id">

  export type customer_permissionOrderByWithAggregationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    customer_id?: SortOrderInput | SortOrder
    _count?: customer_permissionCountOrderByAggregateInput
    _max?: customer_permissionMaxOrderByAggregateInput
    _min?: customer_permissionMinOrderByAggregateInput
  }

  export type customer_permissionScalarWhereWithAggregatesInput = {
    AND?: customer_permissionScalarWhereWithAggregatesInput | customer_permissionScalarWhereWithAggregatesInput[]
    OR?: customer_permissionScalarWhereWithAggregatesInput[]
    NOT?: customer_permissionScalarWhereWithAggregatesInput | customer_permissionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"customer_permission"> | string
    created_at?: DateTimeWithAggregatesFilter<"customer_permission"> | Date | string
    created_by?: StringWithAggregatesFilter<"customer_permission"> | string
    updated_at?: DateTimeNullableWithAggregatesFilter<"customer_permission"> | Date | string | null
    updated_by?: StringNullableWithAggregatesFilter<"customer_permission"> | string | null
    customer_id?: StringNullableWithAggregatesFilter<"customer_permission"> | string | null
  }

  export type customer_resource_permissionWhereInput = {
    AND?: customer_resource_permissionWhereInput | customer_resource_permissionWhereInput[]
    OR?: customer_resource_permissionWhereInput[]
    NOT?: customer_resource_permissionWhereInput | customer_resource_permissionWhereInput[]
    id?: StringFilter<"customer_resource_permission"> | string
    created_at?: DateTimeFilter<"customer_resource_permission"> | Date | string
    created_by?: StringFilter<"customer_resource_permission"> | string
    updated_at?: DateTimeNullableFilter<"customer_resource_permission"> | Date | string | null
    updated_by?: StringNullableFilter<"customer_resource_permission"> | string | null
    resource_id?: StringFilter<"customer_resource_permission"> | string
    resource_type?: Enumcustomer_resource_permission_resource_typeFilter<"customer_resource_permission"> | $Enums.customer_resource_permission_resource_type
    customer_permission_id?: StringFilter<"customer_resource_permission"> | string
    customer_permission?: XOR<Customer_permissionScalarRelationFilter, customer_permissionWhereInput>
  }

  export type customer_resource_permissionOrderByWithRelationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    resource_id?: SortOrder
    resource_type?: SortOrder
    customer_permission_id?: SortOrder
    customer_permission?: customer_permissionOrderByWithRelationInput
    _relevance?: customer_resource_permissionOrderByRelevanceInput
  }

  export type customer_resource_permissionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    customer_permission_id_resource_type_resource_id?: customer_resource_permissionCustomer_permission_idResource_typeResource_idCompoundUniqueInput
    AND?: customer_resource_permissionWhereInput | customer_resource_permissionWhereInput[]
    OR?: customer_resource_permissionWhereInput[]
    NOT?: customer_resource_permissionWhereInput | customer_resource_permissionWhereInput[]
    created_at?: DateTimeFilter<"customer_resource_permission"> | Date | string
    created_by?: StringFilter<"customer_resource_permission"> | string
    updated_at?: DateTimeNullableFilter<"customer_resource_permission"> | Date | string | null
    updated_by?: StringNullableFilter<"customer_resource_permission"> | string | null
    resource_id?: StringFilter<"customer_resource_permission"> | string
    resource_type?: Enumcustomer_resource_permission_resource_typeFilter<"customer_resource_permission"> | $Enums.customer_resource_permission_resource_type
    customer_permission_id?: StringFilter<"customer_resource_permission"> | string
    customer_permission?: XOR<Customer_permissionScalarRelationFilter, customer_permissionWhereInput>
  }, "id" | "customer_permission_id_resource_type_resource_id">

  export type customer_resource_permissionOrderByWithAggregationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    resource_id?: SortOrder
    resource_type?: SortOrder
    customer_permission_id?: SortOrder
    _count?: customer_resource_permissionCountOrderByAggregateInput
    _max?: customer_resource_permissionMaxOrderByAggregateInput
    _min?: customer_resource_permissionMinOrderByAggregateInput
  }

  export type customer_resource_permissionScalarWhereWithAggregatesInput = {
    AND?: customer_resource_permissionScalarWhereWithAggregatesInput | customer_resource_permissionScalarWhereWithAggregatesInput[]
    OR?: customer_resource_permissionScalarWhereWithAggregatesInput[]
    NOT?: customer_resource_permissionScalarWhereWithAggregatesInput | customer_resource_permissionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"customer_resource_permission"> | string
    created_at?: DateTimeWithAggregatesFilter<"customer_resource_permission"> | Date | string
    created_by?: StringWithAggregatesFilter<"customer_resource_permission"> | string
    updated_at?: DateTimeNullableWithAggregatesFilter<"customer_resource_permission"> | Date | string | null
    updated_by?: StringNullableWithAggregatesFilter<"customer_resource_permission"> | string | null
    resource_id?: StringWithAggregatesFilter<"customer_resource_permission"> | string
    resource_type?: Enumcustomer_resource_permission_resource_typeWithAggregatesFilter<"customer_resource_permission"> | $Enums.customer_resource_permission_resource_type
    customer_permission_id?: StringWithAggregatesFilter<"customer_resource_permission"> | string
  }

  export type franchiseWhereInput = {
    AND?: franchiseWhereInput | franchiseWhereInput[]
    OR?: franchiseWhereInput[]
    NOT?: franchiseWhereInput | franchiseWhereInput[]
    id?: StringFilter<"franchise"> | string
    created_at?: DateTimeFilter<"franchise"> | Date | string
    created_by?: StringFilter<"franchise"> | string
    updated_at?: DateTimeNullableFilter<"franchise"> | Date | string | null
    updated_by?: StringNullableFilter<"franchise"> | string | null
    company_name?: StringNullableFilter<"franchise"> | string | null
    logo_img?: StringNullableFilter<"franchise"> | string | null
    customer?: CustomerListRelationFilter
    upload_file?: XOR<Upload_fileNullableScalarRelationFilter, upload_fileWhereInput> | null
    lecture?: LectureListRelationFilter
    medium?: MediumListRelationFilter
    member?: MemberListRelationFilter
    merchant?: MerchantListRelationFilter
    teacher?: TeacherListRelationFilter
    tracking?: TrackingListRelationFilter
    tracking_history?: Tracking_historyListRelationFilter
  }

  export type franchiseOrderByWithRelationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    company_name?: SortOrderInput | SortOrder
    logo_img?: SortOrderInput | SortOrder
    customer?: customerOrderByRelationAggregateInput
    upload_file?: upload_fileOrderByWithRelationInput
    lecture?: lectureOrderByRelationAggregateInput
    medium?: mediumOrderByRelationAggregateInput
    member?: memberOrderByRelationAggregateInput
    merchant?: merchantOrderByRelationAggregateInput
    teacher?: teacherOrderByRelationAggregateInput
    tracking?: trackingOrderByRelationAggregateInput
    tracking_history?: tracking_historyOrderByRelationAggregateInput
    _relevance?: franchiseOrderByRelevanceInput
  }

  export type franchiseWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: franchiseWhereInput | franchiseWhereInput[]
    OR?: franchiseWhereInput[]
    NOT?: franchiseWhereInput | franchiseWhereInput[]
    created_at?: DateTimeFilter<"franchise"> | Date | string
    created_by?: StringFilter<"franchise"> | string
    updated_at?: DateTimeNullableFilter<"franchise"> | Date | string | null
    updated_by?: StringNullableFilter<"franchise"> | string | null
    company_name?: StringNullableFilter<"franchise"> | string | null
    logo_img?: StringNullableFilter<"franchise"> | string | null
    customer?: CustomerListRelationFilter
    upload_file?: XOR<Upload_fileNullableScalarRelationFilter, upload_fileWhereInput> | null
    lecture?: LectureListRelationFilter
    medium?: MediumListRelationFilter
    member?: MemberListRelationFilter
    merchant?: MerchantListRelationFilter
    teacher?: TeacherListRelationFilter
    tracking?: TrackingListRelationFilter
    tracking_history?: Tracking_historyListRelationFilter
  }, "id">

  export type franchiseOrderByWithAggregationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    company_name?: SortOrderInput | SortOrder
    logo_img?: SortOrderInput | SortOrder
    _count?: franchiseCountOrderByAggregateInput
    _max?: franchiseMaxOrderByAggregateInput
    _min?: franchiseMinOrderByAggregateInput
  }

  export type franchiseScalarWhereWithAggregatesInput = {
    AND?: franchiseScalarWhereWithAggregatesInput | franchiseScalarWhereWithAggregatesInput[]
    OR?: franchiseScalarWhereWithAggregatesInput[]
    NOT?: franchiseScalarWhereWithAggregatesInput | franchiseScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"franchise"> | string
    created_at?: DateTimeWithAggregatesFilter<"franchise"> | Date | string
    created_by?: StringWithAggregatesFilter<"franchise"> | string
    updated_at?: DateTimeNullableWithAggregatesFilter<"franchise"> | Date | string | null
    updated_by?: StringNullableWithAggregatesFilter<"franchise"> | string | null
    company_name?: StringNullableWithAggregatesFilter<"franchise"> | string | null
    logo_img?: StringNullableWithAggregatesFilter<"franchise"> | string | null
  }

  export type lectureWhereInput = {
    AND?: lectureWhereInput | lectureWhereInput[]
    OR?: lectureWhereInput[]
    NOT?: lectureWhereInput | lectureWhereInput[]
    id?: StringFilter<"lecture"> | string
    created_at?: DateTimeFilter<"lecture"> | Date | string
    created_by?: StringFilter<"lecture"> | string
    updated_at?: DateTimeNullableFilter<"lecture"> | Date | string | null
    updated_by?: StringNullableFilter<"lecture"> | string | null
    is_paid?: BoolFilter<"lecture"> | boolean
    landing_url?: StringNullableFilter<"lecture"> | string | null
    name?: StringFilter<"lecture"> | string
    franchise_id?: StringNullableFilter<"lecture"> | string | null
    teacher_id?: StringNullableFilter<"lecture"> | string | null
    teacher?: XOR<TeacherNullableScalarRelationFilter, teacherWhereInput> | null
    franchise?: XOR<FranchiseNullableScalarRelationFilter, franchiseWhereInput> | null
    tracking?: TrackingListRelationFilter
    tracking_history?: Tracking_historyListRelationFilter
  }

  export type lectureOrderByWithRelationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    is_paid?: SortOrder
    landing_url?: SortOrderInput | SortOrder
    name?: SortOrder
    franchise_id?: SortOrderInput | SortOrder
    teacher_id?: SortOrderInput | SortOrder
    teacher?: teacherOrderByWithRelationInput
    franchise?: franchiseOrderByWithRelationInput
    tracking?: trackingOrderByRelationAggregateInput
    tracking_history?: tracking_historyOrderByRelationAggregateInput
    _relevance?: lectureOrderByRelevanceInput
  }

  export type lectureWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: lectureWhereInput | lectureWhereInput[]
    OR?: lectureWhereInput[]
    NOT?: lectureWhereInput | lectureWhereInput[]
    created_at?: DateTimeFilter<"lecture"> | Date | string
    created_by?: StringFilter<"lecture"> | string
    updated_at?: DateTimeNullableFilter<"lecture"> | Date | string | null
    updated_by?: StringNullableFilter<"lecture"> | string | null
    is_paid?: BoolFilter<"lecture"> | boolean
    landing_url?: StringNullableFilter<"lecture"> | string | null
    name?: StringFilter<"lecture"> | string
    franchise_id?: StringNullableFilter<"lecture"> | string | null
    teacher_id?: StringNullableFilter<"lecture"> | string | null
    teacher?: XOR<TeacherNullableScalarRelationFilter, teacherWhereInput> | null
    franchise?: XOR<FranchiseNullableScalarRelationFilter, franchiseWhereInput> | null
    tracking?: TrackingListRelationFilter
    tracking_history?: Tracking_historyListRelationFilter
  }, "id">

  export type lectureOrderByWithAggregationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    is_paid?: SortOrder
    landing_url?: SortOrderInput | SortOrder
    name?: SortOrder
    franchise_id?: SortOrderInput | SortOrder
    teacher_id?: SortOrderInput | SortOrder
    _count?: lectureCountOrderByAggregateInput
    _max?: lectureMaxOrderByAggregateInput
    _min?: lectureMinOrderByAggregateInput
  }

  export type lectureScalarWhereWithAggregatesInput = {
    AND?: lectureScalarWhereWithAggregatesInput | lectureScalarWhereWithAggregatesInput[]
    OR?: lectureScalarWhereWithAggregatesInput[]
    NOT?: lectureScalarWhereWithAggregatesInput | lectureScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"lecture"> | string
    created_at?: DateTimeWithAggregatesFilter<"lecture"> | Date | string
    created_by?: StringWithAggregatesFilter<"lecture"> | string
    updated_at?: DateTimeNullableWithAggregatesFilter<"lecture"> | Date | string | null
    updated_by?: StringNullableWithAggregatesFilter<"lecture"> | string | null
    is_paid?: BoolWithAggregatesFilter<"lecture"> | boolean
    landing_url?: StringNullableWithAggregatesFilter<"lecture"> | string | null
    name?: StringWithAggregatesFilter<"lecture"> | string
    franchise_id?: StringNullableWithAggregatesFilter<"lecture"> | string | null
    teacher_id?: StringNullableWithAggregatesFilter<"lecture"> | string | null
  }

  export type mediumWhereInput = {
    AND?: mediumWhereInput | mediumWhereInput[]
    OR?: mediumWhereInput[]
    NOT?: mediumWhereInput | mediumWhereInput[]
    id?: StringFilter<"medium"> | string
    created_at?: DateTimeFilter<"medium"> | Date | string
    created_by?: StringFilter<"medium"> | string
    updated_at?: DateTimeNullableFilter<"medium"> | Date | string | null
    updated_by?: StringNullableFilter<"medium"> | string | null
    name?: StringFilter<"medium"> | string
    franchise_id?: StringNullableFilter<"medium"> | string | null
    franchise?: XOR<FranchiseNullableScalarRelationFilter, franchiseWhereInput> | null
    tracking?: TrackingListRelationFilter
    tracking_history?: Tracking_historyListRelationFilter
  }

  export type mediumOrderByWithRelationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    name?: SortOrder
    franchise_id?: SortOrderInput | SortOrder
    franchise?: franchiseOrderByWithRelationInput
    tracking?: trackingOrderByRelationAggregateInput
    tracking_history?: tracking_historyOrderByRelationAggregateInput
    _relevance?: mediumOrderByRelevanceInput
  }

  export type mediumWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: mediumWhereInput | mediumWhereInput[]
    OR?: mediumWhereInput[]
    NOT?: mediumWhereInput | mediumWhereInput[]
    created_at?: DateTimeFilter<"medium"> | Date | string
    created_by?: StringFilter<"medium"> | string
    updated_at?: DateTimeNullableFilter<"medium"> | Date | string | null
    updated_by?: StringNullableFilter<"medium"> | string | null
    name?: StringFilter<"medium"> | string
    franchise_id?: StringNullableFilter<"medium"> | string | null
    franchise?: XOR<FranchiseNullableScalarRelationFilter, franchiseWhereInput> | null
    tracking?: TrackingListRelationFilter
    tracking_history?: Tracking_historyListRelationFilter
  }, "id">

  export type mediumOrderByWithAggregationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    name?: SortOrder
    franchise_id?: SortOrderInput | SortOrder
    _count?: mediumCountOrderByAggregateInput
    _max?: mediumMaxOrderByAggregateInput
    _min?: mediumMinOrderByAggregateInput
  }

  export type mediumScalarWhereWithAggregatesInput = {
    AND?: mediumScalarWhereWithAggregatesInput | mediumScalarWhereWithAggregatesInput[]
    OR?: mediumScalarWhereWithAggregatesInput[]
    NOT?: mediumScalarWhereWithAggregatesInput | mediumScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"medium"> | string
    created_at?: DateTimeWithAggregatesFilter<"medium"> | Date | string
    created_by?: StringWithAggregatesFilter<"medium"> | string
    updated_at?: DateTimeNullableWithAggregatesFilter<"medium"> | Date | string | null
    updated_by?: StringNullableWithAggregatesFilter<"medium"> | string | null
    name?: StringWithAggregatesFilter<"medium"> | string
    franchise_id?: StringNullableWithAggregatesFilter<"medium"> | string | null
  }

  export type memberWhereInput = {
    AND?: memberWhereInput | memberWhereInput[]
    OR?: memberWhereInput[]
    NOT?: memberWhereInput | memberWhereInput[]
    id?: StringFilter<"member"> | string
    created_at?: DateTimeFilter<"member"> | Date | string
    created_by?: StringFilter<"member"> | string
    updated_at?: DateTimeNullableFilter<"member"> | Date | string | null
    updated_by?: StringNullableFilter<"member"> | string | null
    billing_phone?: StringNullableFilter<"member"> | string | null
    first_name?: StringNullableFilter<"member"> | string | null
    franchise_id?: StringNullableFilter<"member"> | string | null
    franchise?: XOR<FranchiseNullableScalarRelationFilter, franchiseWhereInput> | null
    tracking_history?: Tracking_historyListRelationFilter
  }

  export type memberOrderByWithRelationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    billing_phone?: SortOrderInput | SortOrder
    first_name?: SortOrderInput | SortOrder
    franchise_id?: SortOrderInput | SortOrder
    franchise?: franchiseOrderByWithRelationInput
    tracking_history?: tracking_historyOrderByRelationAggregateInput
    _relevance?: memberOrderByRelevanceInput
  }

  export type memberWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: memberWhereInput | memberWhereInput[]
    OR?: memberWhereInput[]
    NOT?: memberWhereInput | memberWhereInput[]
    created_at?: DateTimeFilter<"member"> | Date | string
    created_by?: StringFilter<"member"> | string
    updated_at?: DateTimeNullableFilter<"member"> | Date | string | null
    updated_by?: StringNullableFilter<"member"> | string | null
    billing_phone?: StringNullableFilter<"member"> | string | null
    first_name?: StringNullableFilter<"member"> | string | null
    franchise_id?: StringNullableFilter<"member"> | string | null
    franchise?: XOR<FranchiseNullableScalarRelationFilter, franchiseWhereInput> | null
    tracking_history?: Tracking_historyListRelationFilter
  }, "id">

  export type memberOrderByWithAggregationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    billing_phone?: SortOrderInput | SortOrder
    first_name?: SortOrderInput | SortOrder
    franchise_id?: SortOrderInput | SortOrder
    _count?: memberCountOrderByAggregateInput
    _max?: memberMaxOrderByAggregateInput
    _min?: memberMinOrderByAggregateInput
  }

  export type memberScalarWhereWithAggregatesInput = {
    AND?: memberScalarWhereWithAggregatesInput | memberScalarWhereWithAggregatesInput[]
    OR?: memberScalarWhereWithAggregatesInput[]
    NOT?: memberScalarWhereWithAggregatesInput | memberScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"member"> | string
    created_at?: DateTimeWithAggregatesFilter<"member"> | Date | string
    created_by?: StringWithAggregatesFilter<"member"> | string
    updated_at?: DateTimeNullableWithAggregatesFilter<"member"> | Date | string | null
    updated_by?: StringNullableWithAggregatesFilter<"member"> | string | null
    billing_phone?: StringNullableWithAggregatesFilter<"member"> | string | null
    first_name?: StringNullableWithAggregatesFilter<"member"> | string | null
    franchise_id?: StringNullableWithAggregatesFilter<"member"> | string | null
  }

  export type merchantWhereInput = {
    AND?: merchantWhereInput | merchantWhereInput[]
    OR?: merchantWhereInput[]
    NOT?: merchantWhereInput | merchantWhereInput[]
    id?: StringFilter<"merchant"> | string
    created_at?: DateTimeFilter<"merchant"> | Date | string
    created_by?: StringFilter<"merchant"> | string
    updated_at?: DateTimeNullableFilter<"merchant"> | Date | string | null
    updated_by?: StringNullableFilter<"merchant"> | string | null
    name?: StringFilter<"merchant"> | string
    franchise_id?: StringNullableFilter<"merchant"> | string | null
    franchise?: XOR<FranchiseNullableScalarRelationFilter, franchiseWhereInput> | null
    tracking?: TrackingListRelationFilter
    tracking_history?: Tracking_historyListRelationFilter
  }

  export type merchantOrderByWithRelationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    name?: SortOrder
    franchise_id?: SortOrderInput | SortOrder
    franchise?: franchiseOrderByWithRelationInput
    tracking?: trackingOrderByRelationAggregateInput
    tracking_history?: tracking_historyOrderByRelationAggregateInput
    _relevance?: merchantOrderByRelevanceInput
  }

  export type merchantWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: merchantWhereInput | merchantWhereInput[]
    OR?: merchantWhereInput[]
    NOT?: merchantWhereInput | merchantWhereInput[]
    created_at?: DateTimeFilter<"merchant"> | Date | string
    created_by?: StringFilter<"merchant"> | string
    updated_at?: DateTimeNullableFilter<"merchant"> | Date | string | null
    updated_by?: StringNullableFilter<"merchant"> | string | null
    name?: StringFilter<"merchant"> | string
    franchise_id?: StringNullableFilter<"merchant"> | string | null
    franchise?: XOR<FranchiseNullableScalarRelationFilter, franchiseWhereInput> | null
    tracking?: TrackingListRelationFilter
    tracking_history?: Tracking_historyListRelationFilter
  }, "id">

  export type merchantOrderByWithAggregationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    name?: SortOrder
    franchise_id?: SortOrderInput | SortOrder
    _count?: merchantCountOrderByAggregateInput
    _max?: merchantMaxOrderByAggregateInput
    _min?: merchantMinOrderByAggregateInput
  }

  export type merchantScalarWhereWithAggregatesInput = {
    AND?: merchantScalarWhereWithAggregatesInput | merchantScalarWhereWithAggregatesInput[]
    OR?: merchantScalarWhereWithAggregatesInput[]
    NOT?: merchantScalarWhereWithAggregatesInput | merchantScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"merchant"> | string
    created_at?: DateTimeWithAggregatesFilter<"merchant"> | Date | string
    created_by?: StringWithAggregatesFilter<"merchant"> | string
    updated_at?: DateTimeNullableWithAggregatesFilter<"merchant"> | Date | string | null
    updated_by?: StringNullableWithAggregatesFilter<"merchant"> | string | null
    name?: StringWithAggregatesFilter<"merchant"> | string
    franchise_id?: StringNullableWithAggregatesFilter<"merchant"> | string | null
  }

  export type teacherWhereInput = {
    AND?: teacherWhereInput | teacherWhereInput[]
    OR?: teacherWhereInput[]
    NOT?: teacherWhereInput | teacherWhereInput[]
    id?: StringFilter<"teacher"> | string
    created_at?: DateTimeFilter<"teacher"> | Date | string
    created_by?: StringFilter<"teacher"> | string
    updated_at?: DateTimeNullableFilter<"teacher"> | Date | string | null
    updated_by?: StringNullableFilter<"teacher"> | string | null
    name?: StringFilter<"teacher"> | string
    franchise_id?: StringNullableFilter<"teacher"> | string | null
    lecture?: LectureListRelationFilter
    franchise?: XOR<FranchiseNullableScalarRelationFilter, franchiseWhereInput> | null
  }

  export type teacherOrderByWithRelationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    name?: SortOrder
    franchise_id?: SortOrderInput | SortOrder
    lecture?: lectureOrderByRelationAggregateInput
    franchise?: franchiseOrderByWithRelationInput
    _relevance?: teacherOrderByRelevanceInput
  }

  export type teacherWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: teacherWhereInput | teacherWhereInput[]
    OR?: teacherWhereInput[]
    NOT?: teacherWhereInput | teacherWhereInput[]
    created_at?: DateTimeFilter<"teacher"> | Date | string
    created_by?: StringFilter<"teacher"> | string
    updated_at?: DateTimeNullableFilter<"teacher"> | Date | string | null
    updated_by?: StringNullableFilter<"teacher"> | string | null
    name?: StringFilter<"teacher"> | string
    franchise_id?: StringNullableFilter<"teacher"> | string | null
    lecture?: LectureListRelationFilter
    franchise?: XOR<FranchiseNullableScalarRelationFilter, franchiseWhereInput> | null
  }, "id">

  export type teacherOrderByWithAggregationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    name?: SortOrder
    franchise_id?: SortOrderInput | SortOrder
    _count?: teacherCountOrderByAggregateInput
    _max?: teacherMaxOrderByAggregateInput
    _min?: teacherMinOrderByAggregateInput
  }

  export type teacherScalarWhereWithAggregatesInput = {
    AND?: teacherScalarWhereWithAggregatesInput | teacherScalarWhereWithAggregatesInput[]
    OR?: teacherScalarWhereWithAggregatesInput[]
    NOT?: teacherScalarWhereWithAggregatesInput | teacherScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"teacher"> | string
    created_at?: DateTimeWithAggregatesFilter<"teacher"> | Date | string
    created_by?: StringWithAggregatesFilter<"teacher"> | string
    updated_at?: DateTimeNullableWithAggregatesFilter<"teacher"> | Date | string | null
    updated_by?: StringNullableWithAggregatesFilter<"teacher"> | string | null
    name?: StringWithAggregatesFilter<"teacher"> | string
    franchise_id?: StringNullableWithAggregatesFilter<"teacher"> | string | null
  }

  export type trackingWhereInput = {
    AND?: trackingWhereInput | trackingWhereInput[]
    OR?: trackingWhereInput[]
    NOT?: trackingWhereInput | trackingWhereInput[]
    id?: StringFilter<"tracking"> | string
    created_at?: DateTimeFilter<"tracking"> | Date | string
    created_by?: StringFilter<"tracking"> | string
    updated_at?: DateTimeNullableFilter<"tracking"> | Date | string | null
    updated_by?: StringNullableFilter<"tracking"> | string | null
    ad_cost?: BigIntFilter<"tracking"> | bigint | number
    parameter_name?: StringFilter<"tracking"> | string
    franchise_id?: StringNullableFilter<"tracking"> | string | null
    lecture_id?: StringFilter<"tracking"> | string
    medium_id?: StringFilter<"tracking"> | string
    merchant_id?: StringFilter<"tracking"> | string
    published_at?: DateTimeNullableFilter<"tracking"> | Date | string | null
    franchise?: XOR<FranchiseNullableScalarRelationFilter, franchiseWhereInput> | null
    lecture?: XOR<LectureScalarRelationFilter, lectureWhereInput>
    medium?: XOR<MediumScalarRelationFilter, mediumWhereInput>
    merchant?: XOR<MerchantScalarRelationFilter, merchantWhereInput>
  }

  export type trackingOrderByWithRelationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    ad_cost?: SortOrder
    parameter_name?: SortOrder
    franchise_id?: SortOrderInput | SortOrder
    lecture_id?: SortOrder
    medium_id?: SortOrder
    merchant_id?: SortOrder
    published_at?: SortOrderInput | SortOrder
    franchise?: franchiseOrderByWithRelationInput
    lecture?: lectureOrderByWithRelationInput
    medium?: mediumOrderByWithRelationInput
    merchant?: merchantOrderByWithRelationInput
    _relevance?: trackingOrderByRelevanceInput
  }

  export type trackingWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: trackingWhereInput | trackingWhereInput[]
    OR?: trackingWhereInput[]
    NOT?: trackingWhereInput | trackingWhereInput[]
    created_at?: DateTimeFilter<"tracking"> | Date | string
    created_by?: StringFilter<"tracking"> | string
    updated_at?: DateTimeNullableFilter<"tracking"> | Date | string | null
    updated_by?: StringNullableFilter<"tracking"> | string | null
    ad_cost?: BigIntFilter<"tracking"> | bigint | number
    parameter_name?: StringFilter<"tracking"> | string
    franchise_id?: StringNullableFilter<"tracking"> | string | null
    lecture_id?: StringFilter<"tracking"> | string
    medium_id?: StringFilter<"tracking"> | string
    merchant_id?: StringFilter<"tracking"> | string
    published_at?: DateTimeNullableFilter<"tracking"> | Date | string | null
    franchise?: XOR<FranchiseNullableScalarRelationFilter, franchiseWhereInput> | null
    lecture?: XOR<LectureScalarRelationFilter, lectureWhereInput>
    medium?: XOR<MediumScalarRelationFilter, mediumWhereInput>
    merchant?: XOR<MerchantScalarRelationFilter, merchantWhereInput>
  }, "id">

  export type trackingOrderByWithAggregationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    ad_cost?: SortOrder
    parameter_name?: SortOrder
    franchise_id?: SortOrderInput | SortOrder
    lecture_id?: SortOrder
    medium_id?: SortOrder
    merchant_id?: SortOrder
    published_at?: SortOrderInput | SortOrder
    _count?: trackingCountOrderByAggregateInput
    _avg?: trackingAvgOrderByAggregateInput
    _max?: trackingMaxOrderByAggregateInput
    _min?: trackingMinOrderByAggregateInput
    _sum?: trackingSumOrderByAggregateInput
  }

  export type trackingScalarWhereWithAggregatesInput = {
    AND?: trackingScalarWhereWithAggregatesInput | trackingScalarWhereWithAggregatesInput[]
    OR?: trackingScalarWhereWithAggregatesInput[]
    NOT?: trackingScalarWhereWithAggregatesInput | trackingScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"tracking"> | string
    created_at?: DateTimeWithAggregatesFilter<"tracking"> | Date | string
    created_by?: StringWithAggregatesFilter<"tracking"> | string
    updated_at?: DateTimeNullableWithAggregatesFilter<"tracking"> | Date | string | null
    updated_by?: StringNullableWithAggregatesFilter<"tracking"> | string | null
    ad_cost?: BigIntWithAggregatesFilter<"tracking"> | bigint | number
    parameter_name?: StringWithAggregatesFilter<"tracking"> | string
    franchise_id?: StringNullableWithAggregatesFilter<"tracking"> | string | null
    lecture_id?: StringWithAggregatesFilter<"tracking"> | string
    medium_id?: StringWithAggregatesFilter<"tracking"> | string
    merchant_id?: StringWithAggregatesFilter<"tracking"> | string
    published_at?: DateTimeNullableWithAggregatesFilter<"tracking"> | Date | string | null
  }

  export type tracking_historyWhereInput = {
    AND?: tracking_historyWhereInput | tracking_historyWhereInput[]
    OR?: tracking_historyWhereInput[]
    NOT?: tracking_historyWhereInput | tracking_historyWhereInput[]
    id?: StringFilter<"tracking_history"> | string
    created_at?: DateTimeFilter<"tracking_history"> | Date | string
    created_by?: StringFilter<"tracking_history"> | string
    updated_at?: DateTimeNullableFilter<"tracking_history"> | Date | string | null
    updated_by?: StringNullableFilter<"tracking_history"> | string | null
    inflow_url?: StringNullableFilter<"tracking_history"> | string | null
    ip?: StringNullableFilter<"tracking_history"> | string | null
    parameter_name?: StringNullableFilter<"tracking_history"> | string | null
    franchise_id?: StringNullableFilter<"tracking_history"> | string | null
    lecture_id?: StringFilter<"tracking_history"> | string
    medium_id?: StringNullableFilter<"tracking_history"> | string | null
    member_id?: StringFilter<"tracking_history"> | string
    merchant_id?: StringNullableFilter<"tracking_history"> | string | null
    franchise?: XOR<FranchiseNullableScalarRelationFilter, franchiseWhereInput> | null
    member?: XOR<MemberScalarRelationFilter, memberWhereInput>
    medium?: XOR<MediumNullableScalarRelationFilter, mediumWhereInput> | null
    merchant?: XOR<MerchantNullableScalarRelationFilter, merchantWhereInput> | null
    lecture?: XOR<LectureScalarRelationFilter, lectureWhereInput>
  }

  export type tracking_historyOrderByWithRelationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    inflow_url?: SortOrderInput | SortOrder
    ip?: SortOrderInput | SortOrder
    parameter_name?: SortOrderInput | SortOrder
    franchise_id?: SortOrderInput | SortOrder
    lecture_id?: SortOrder
    medium_id?: SortOrderInput | SortOrder
    member_id?: SortOrder
    merchant_id?: SortOrderInput | SortOrder
    franchise?: franchiseOrderByWithRelationInput
    member?: memberOrderByWithRelationInput
    medium?: mediumOrderByWithRelationInput
    merchant?: merchantOrderByWithRelationInput
    lecture?: lectureOrderByWithRelationInput
    _relevance?: tracking_historyOrderByRelevanceInput
  }

  export type tracking_historyWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: tracking_historyWhereInput | tracking_historyWhereInput[]
    OR?: tracking_historyWhereInput[]
    NOT?: tracking_historyWhereInput | tracking_historyWhereInput[]
    created_at?: DateTimeFilter<"tracking_history"> | Date | string
    created_by?: StringFilter<"tracking_history"> | string
    updated_at?: DateTimeNullableFilter<"tracking_history"> | Date | string | null
    updated_by?: StringNullableFilter<"tracking_history"> | string | null
    inflow_url?: StringNullableFilter<"tracking_history"> | string | null
    ip?: StringNullableFilter<"tracking_history"> | string | null
    parameter_name?: StringNullableFilter<"tracking_history"> | string | null
    franchise_id?: StringNullableFilter<"tracking_history"> | string | null
    lecture_id?: StringFilter<"tracking_history"> | string
    medium_id?: StringNullableFilter<"tracking_history"> | string | null
    member_id?: StringFilter<"tracking_history"> | string
    merchant_id?: StringNullableFilter<"tracking_history"> | string | null
    franchise?: XOR<FranchiseNullableScalarRelationFilter, franchiseWhereInput> | null
    member?: XOR<MemberScalarRelationFilter, memberWhereInput>
    medium?: XOR<MediumNullableScalarRelationFilter, mediumWhereInput> | null
    merchant?: XOR<MerchantNullableScalarRelationFilter, merchantWhereInput> | null
    lecture?: XOR<LectureScalarRelationFilter, lectureWhereInput>
  }, "id">

  export type tracking_historyOrderByWithAggregationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    inflow_url?: SortOrderInput | SortOrder
    ip?: SortOrderInput | SortOrder
    parameter_name?: SortOrderInput | SortOrder
    franchise_id?: SortOrderInput | SortOrder
    lecture_id?: SortOrder
    medium_id?: SortOrderInput | SortOrder
    member_id?: SortOrder
    merchant_id?: SortOrderInput | SortOrder
    _count?: tracking_historyCountOrderByAggregateInput
    _max?: tracking_historyMaxOrderByAggregateInput
    _min?: tracking_historyMinOrderByAggregateInput
  }

  export type tracking_historyScalarWhereWithAggregatesInput = {
    AND?: tracking_historyScalarWhereWithAggregatesInput | tracking_historyScalarWhereWithAggregatesInput[]
    OR?: tracking_historyScalarWhereWithAggregatesInput[]
    NOT?: tracking_historyScalarWhereWithAggregatesInput | tracking_historyScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"tracking_history"> | string
    created_at?: DateTimeWithAggregatesFilter<"tracking_history"> | Date | string
    created_by?: StringWithAggregatesFilter<"tracking_history"> | string
    updated_at?: DateTimeNullableWithAggregatesFilter<"tracking_history"> | Date | string | null
    updated_by?: StringNullableWithAggregatesFilter<"tracking_history"> | string | null
    inflow_url?: StringNullableWithAggregatesFilter<"tracking_history"> | string | null
    ip?: StringNullableWithAggregatesFilter<"tracking_history"> | string | null
    parameter_name?: StringNullableWithAggregatesFilter<"tracking_history"> | string | null
    franchise_id?: StringNullableWithAggregatesFilter<"tracking_history"> | string | null
    lecture_id?: StringWithAggregatesFilter<"tracking_history"> | string
    medium_id?: StringNullableWithAggregatesFilter<"tracking_history"> | string | null
    member_id?: StringWithAggregatesFilter<"tracking_history"> | string
    merchant_id?: StringNullableWithAggregatesFilter<"tracking_history"> | string | null
  }

  export type upload_fileWhereInput = {
    AND?: upload_fileWhereInput | upload_fileWhereInput[]
    OR?: upload_fileWhereInput[]
    NOT?: upload_fileWhereInput | upload_fileWhereInput[]
    id?: StringFilter<"upload_file"> | string
    created_at?: DateTimeFilter<"upload_file"> | Date | string
    created_by?: StringFilter<"upload_file"> | string
    updated_at?: DateTimeNullableFilter<"upload_file"> | Date | string | null
    updated_by?: StringNullableFilter<"upload_file"> | string | null
    file_path?: StringNullableFilter<"upload_file"> | string | null
    file_size?: BigIntNullableFilter<"upload_file"> | bigint | number | null
    file_type?: StringNullableFilter<"upload_file"> | string | null
    original_file_name?: StringNullableFilter<"upload_file"> | string | null
    stored_file_name?: StringNullableFilter<"upload_file"> | string | null
    franchise?: FranchiseListRelationFilter
  }

  export type upload_fileOrderByWithRelationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    file_path?: SortOrderInput | SortOrder
    file_size?: SortOrderInput | SortOrder
    file_type?: SortOrderInput | SortOrder
    original_file_name?: SortOrderInput | SortOrder
    stored_file_name?: SortOrderInput | SortOrder
    franchise?: franchiseOrderByRelationAggregateInput
    _relevance?: upload_fileOrderByRelevanceInput
  }

  export type upload_fileWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: upload_fileWhereInput | upload_fileWhereInput[]
    OR?: upload_fileWhereInput[]
    NOT?: upload_fileWhereInput | upload_fileWhereInput[]
    created_at?: DateTimeFilter<"upload_file"> | Date | string
    created_by?: StringFilter<"upload_file"> | string
    updated_at?: DateTimeNullableFilter<"upload_file"> | Date | string | null
    updated_by?: StringNullableFilter<"upload_file"> | string | null
    file_path?: StringNullableFilter<"upload_file"> | string | null
    file_size?: BigIntNullableFilter<"upload_file"> | bigint | number | null
    file_type?: StringNullableFilter<"upload_file"> | string | null
    original_file_name?: StringNullableFilter<"upload_file"> | string | null
    stored_file_name?: StringNullableFilter<"upload_file"> | string | null
    franchise?: FranchiseListRelationFilter
  }, "id">

  export type upload_fileOrderByWithAggregationInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    file_path?: SortOrderInput | SortOrder
    file_size?: SortOrderInput | SortOrder
    file_type?: SortOrderInput | SortOrder
    original_file_name?: SortOrderInput | SortOrder
    stored_file_name?: SortOrderInput | SortOrder
    _count?: upload_fileCountOrderByAggregateInput
    _avg?: upload_fileAvgOrderByAggregateInput
    _max?: upload_fileMaxOrderByAggregateInput
    _min?: upload_fileMinOrderByAggregateInput
    _sum?: upload_fileSumOrderByAggregateInput
  }

  export type upload_fileScalarWhereWithAggregatesInput = {
    AND?: upload_fileScalarWhereWithAggregatesInput | upload_fileScalarWhereWithAggregatesInput[]
    OR?: upload_fileScalarWhereWithAggregatesInput[]
    NOT?: upload_fileScalarWhereWithAggregatesInput | upload_fileScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"upload_file"> | string
    created_at?: DateTimeWithAggregatesFilter<"upload_file"> | Date | string
    created_by?: StringWithAggregatesFilter<"upload_file"> | string
    updated_at?: DateTimeNullableWithAggregatesFilter<"upload_file"> | Date | string | null
    updated_by?: StringNullableWithAggregatesFilter<"upload_file"> | string | null
    file_path?: StringNullableWithAggregatesFilter<"upload_file"> | string | null
    file_size?: BigIntNullableWithAggregatesFilter<"upload_file"> | bigint | number | null
    file_type?: StringNullableWithAggregatesFilter<"upload_file"> | string | null
    original_file_name?: StringNullableWithAggregatesFilter<"upload_file"> | string | null
    stored_file_name?: StringNullableWithAggregatesFilter<"upload_file"> | string | null
  }

  export type customerCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    login_id: string
    login_pw?: string | null
    name?: string | null
    role?: string | null
    tel_no?: string | null
    franchise?: franchiseCreateNestedOneWithoutCustomerInput
    customer_permission?: customer_permissionCreateNestedManyWithoutCustomerInput
  }

  export type customerUncheckedCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    login_id: string
    login_pw?: string | null
    name?: string | null
    role?: string | null
    tel_no?: string | null
    franchise_id?: string | null
    customer_permission?: customer_permissionUncheckedCreateNestedManyWithoutCustomerInput
  }

  export type customerUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    login_id?: StringFieldUpdateOperationsInput | string
    login_pw?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    tel_no?: NullableStringFieldUpdateOperationsInput | string | null
    franchise?: franchiseUpdateOneWithoutCustomerNestedInput
    customer_permission?: customer_permissionUpdateManyWithoutCustomerNestedInput
  }

  export type customerUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    login_id?: StringFieldUpdateOperationsInput | string
    login_pw?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    tel_no?: NullableStringFieldUpdateOperationsInput | string | null
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    customer_permission?: customer_permissionUncheckedUpdateManyWithoutCustomerNestedInput
  }

  export type customerCreateManyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    login_id: string
    login_pw?: string | null
    name?: string | null
    role?: string | null
    tel_no?: string | null
    franchise_id?: string | null
  }

  export type customerUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    login_id?: StringFieldUpdateOperationsInput | string
    login_pw?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    tel_no?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type customerUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    login_id?: StringFieldUpdateOperationsInput | string
    login_pw?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    tel_no?: NullableStringFieldUpdateOperationsInput | string | null
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type customer_permissionCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    customer?: customerCreateNestedOneWithoutCustomer_permissionInput
    customer_resource_permission?: customer_resource_permissionCreateNestedManyWithoutCustomer_permissionInput
  }

  export type customer_permissionUncheckedCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    customer_id?: string | null
    customer_resource_permission?: customer_resource_permissionUncheckedCreateNestedManyWithoutCustomer_permissionInput
  }

  export type customer_permissionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUpdateOneWithoutCustomer_permissionNestedInput
    customer_resource_permission?: customer_resource_permissionUpdateManyWithoutCustomer_permissionNestedInput
  }

  export type customer_permissionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    customer_id?: NullableStringFieldUpdateOperationsInput | string | null
    customer_resource_permission?: customer_resource_permissionUncheckedUpdateManyWithoutCustomer_permissionNestedInput
  }

  export type customer_permissionCreateManyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    customer_id?: string | null
  }

  export type customer_permissionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type customer_permissionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    customer_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type customer_resource_permissionCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    resource_id: string
    resource_type: $Enums.customer_resource_permission_resource_type
    customer_permission: customer_permissionCreateNestedOneWithoutCustomer_resource_permissionInput
  }

  export type customer_resource_permissionUncheckedCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    resource_id: string
    resource_type: $Enums.customer_resource_permission_resource_type
    customer_permission_id: string
  }

  export type customer_resource_permissionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    resource_id?: StringFieldUpdateOperationsInput | string
    resource_type?: Enumcustomer_resource_permission_resource_typeFieldUpdateOperationsInput | $Enums.customer_resource_permission_resource_type
    customer_permission?: customer_permissionUpdateOneRequiredWithoutCustomer_resource_permissionNestedInput
  }

  export type customer_resource_permissionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    resource_id?: StringFieldUpdateOperationsInput | string
    resource_type?: Enumcustomer_resource_permission_resource_typeFieldUpdateOperationsInput | $Enums.customer_resource_permission_resource_type
    customer_permission_id?: StringFieldUpdateOperationsInput | string
  }

  export type customer_resource_permissionCreateManyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    resource_id: string
    resource_type: $Enums.customer_resource_permission_resource_type
    customer_permission_id: string
  }

  export type customer_resource_permissionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    resource_id?: StringFieldUpdateOperationsInput | string
    resource_type?: Enumcustomer_resource_permission_resource_typeFieldUpdateOperationsInput | $Enums.customer_resource_permission_resource_type
  }

  export type customer_resource_permissionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    resource_id?: StringFieldUpdateOperationsInput | string
    resource_type?: Enumcustomer_resource_permission_resource_typeFieldUpdateOperationsInput | $Enums.customer_resource_permission_resource_type
    customer_permission_id?: StringFieldUpdateOperationsInput | string
  }

  export type franchiseCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    customer?: customerCreateNestedManyWithoutFranchiseInput
    upload_file?: upload_fileCreateNestedOneWithoutFranchiseInput
    lecture?: lectureCreateNestedManyWithoutFranchiseInput
    medium?: mediumCreateNestedManyWithoutFranchiseInput
    member?: memberCreateNestedManyWithoutFranchiseInput
    merchant?: merchantCreateNestedManyWithoutFranchiseInput
    teacher?: teacherCreateNestedManyWithoutFranchiseInput
    tracking?: trackingCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseUncheckedCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    logo_img?: string | null
    customer?: customerUncheckedCreateNestedManyWithoutFranchiseInput
    lecture?: lectureUncheckedCreateNestedManyWithoutFranchiseInput
    medium?: mediumUncheckedCreateNestedManyWithoutFranchiseInput
    member?: memberUncheckedCreateNestedManyWithoutFranchiseInput
    merchant?: merchantUncheckedCreateNestedManyWithoutFranchiseInput
    teacher?: teacherUncheckedCreateNestedManyWithoutFranchiseInput
    tracking?: trackingUncheckedCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUpdateManyWithoutFranchiseNestedInput
    upload_file?: upload_fileUpdateOneWithoutFranchiseNestedInput
    lecture?: lectureUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUpdateManyWithoutFranchiseNestedInput
    member?: memberUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutFranchiseNestedInput
  }

  export type franchiseUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    logo_img?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUncheckedUpdateManyWithoutFranchiseNestedInput
    lecture?: lectureUncheckedUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUncheckedUpdateManyWithoutFranchiseNestedInput
    member?: memberUncheckedUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUncheckedUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type franchiseCreateManyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    logo_img?: string | null
  }

  export type franchiseUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type franchiseUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    logo_img?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type lectureCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    is_paid: boolean
    landing_url?: string | null
    name: string
    teacher?: teacherCreateNestedOneWithoutLectureInput
    franchise?: franchiseCreateNestedOneWithoutLectureInput
    tracking?: trackingCreateNestedManyWithoutLectureInput
    tracking_history?: tracking_historyCreateNestedManyWithoutLectureInput
  }

  export type lectureUncheckedCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    is_paid: boolean
    landing_url?: string | null
    name: string
    franchise_id?: string | null
    teacher_id?: string | null
    tracking?: trackingUncheckedCreateNestedManyWithoutLectureInput
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutLectureInput
  }

  export type lectureUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    is_paid?: BoolFieldUpdateOperationsInput | boolean
    landing_url?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    teacher?: teacherUpdateOneWithoutLectureNestedInput
    franchise?: franchiseUpdateOneWithoutLectureNestedInput
    tracking?: trackingUpdateManyWithoutLectureNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutLectureNestedInput
  }

  export type lectureUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    is_paid?: BoolFieldUpdateOperationsInput | boolean
    landing_url?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    teacher_id?: NullableStringFieldUpdateOperationsInput | string | null
    tracking?: trackingUncheckedUpdateManyWithoutLectureNestedInput
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutLectureNestedInput
  }

  export type lectureCreateManyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    is_paid: boolean
    landing_url?: string | null
    name: string
    franchise_id?: string | null
    teacher_id?: string | null
  }

  export type lectureUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    is_paid?: BoolFieldUpdateOperationsInput | boolean
    landing_url?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
  }

  export type lectureUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    is_paid?: BoolFieldUpdateOperationsInput | boolean
    landing_url?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    teacher_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type mediumCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise?: franchiseCreateNestedOneWithoutMediumInput
    tracking?: trackingCreateNestedManyWithoutMediumInput
    tracking_history?: tracking_historyCreateNestedManyWithoutMediumInput
  }

  export type mediumUncheckedCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise_id?: string | null
    tracking?: trackingUncheckedCreateNestedManyWithoutMediumInput
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutMediumInput
  }

  export type mediumUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise?: franchiseUpdateOneWithoutMediumNestedInput
    tracking?: trackingUpdateManyWithoutMediumNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutMediumNestedInput
  }

  export type mediumUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    tracking?: trackingUncheckedUpdateManyWithoutMediumNestedInput
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutMediumNestedInput
  }

  export type mediumCreateManyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise_id?: string | null
  }

  export type mediumUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
  }

  export type mediumUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type memberCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    billing_phone?: string | null
    first_name?: string | null
    franchise?: franchiseCreateNestedOneWithoutMemberInput
    tracking_history?: tracking_historyCreateNestedManyWithoutMemberInput
  }

  export type memberUncheckedCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    billing_phone?: string | null
    first_name?: string | null
    franchise_id?: string | null
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutMemberInput
  }

  export type memberUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    billing_phone?: NullableStringFieldUpdateOperationsInput | string | null
    first_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise?: franchiseUpdateOneWithoutMemberNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutMemberNestedInput
  }

  export type memberUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    billing_phone?: NullableStringFieldUpdateOperationsInput | string | null
    first_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutMemberNestedInput
  }

  export type memberCreateManyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    billing_phone?: string | null
    first_name?: string | null
    franchise_id?: string | null
  }

  export type memberUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    billing_phone?: NullableStringFieldUpdateOperationsInput | string | null
    first_name?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type memberUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    billing_phone?: NullableStringFieldUpdateOperationsInput | string | null
    first_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type merchantCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise?: franchiseCreateNestedOneWithoutMerchantInput
    tracking?: trackingCreateNestedManyWithoutMerchantInput
    tracking_history?: tracking_historyCreateNestedManyWithoutMerchantInput
  }

  export type merchantUncheckedCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise_id?: string | null
    tracking?: trackingUncheckedCreateNestedManyWithoutMerchantInput
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutMerchantInput
  }

  export type merchantUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise?: franchiseUpdateOneWithoutMerchantNestedInput
    tracking?: trackingUpdateManyWithoutMerchantNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutMerchantNestedInput
  }

  export type merchantUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    tracking?: trackingUncheckedUpdateManyWithoutMerchantNestedInput
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutMerchantNestedInput
  }

  export type merchantCreateManyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise_id?: string | null
  }

  export type merchantUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
  }

  export type merchantUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type teacherCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    lecture?: lectureCreateNestedManyWithoutTeacherInput
    franchise?: franchiseCreateNestedOneWithoutTeacherInput
  }

  export type teacherUncheckedCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise_id?: string | null
    lecture?: lectureUncheckedCreateNestedManyWithoutTeacherInput
  }

  export type teacherUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    lecture?: lectureUpdateManyWithoutTeacherNestedInput
    franchise?: franchiseUpdateOneWithoutTeacherNestedInput
  }

  export type teacherUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    lecture?: lectureUncheckedUpdateManyWithoutTeacherNestedInput
  }

  export type teacherCreateManyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise_id?: string | null
  }

  export type teacherUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
  }

  export type teacherUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type trackingCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    ad_cost: bigint | number
    parameter_name: string
    published_at?: Date | string | null
    franchise?: franchiseCreateNestedOneWithoutTrackingInput
    lecture: lectureCreateNestedOneWithoutTrackingInput
    medium: mediumCreateNestedOneWithoutTrackingInput
    merchant: merchantCreateNestedOneWithoutTrackingInput
  }

  export type trackingUncheckedCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    ad_cost: bigint | number
    parameter_name: string
    franchise_id?: string | null
    lecture_id: string
    medium_id: string
    merchant_id: string
    published_at?: Date | string | null
  }

  export type trackingUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    ad_cost?: BigIntFieldUpdateOperationsInput | bigint | number
    parameter_name?: StringFieldUpdateOperationsInput | string
    published_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    franchise?: franchiseUpdateOneWithoutTrackingNestedInput
    lecture?: lectureUpdateOneRequiredWithoutTrackingNestedInput
    medium?: mediumUpdateOneRequiredWithoutTrackingNestedInput
    merchant?: merchantUpdateOneRequiredWithoutTrackingNestedInput
  }

  export type trackingUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    ad_cost?: BigIntFieldUpdateOperationsInput | bigint | number
    parameter_name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    lecture_id?: StringFieldUpdateOperationsInput | string
    medium_id?: StringFieldUpdateOperationsInput | string
    merchant_id?: StringFieldUpdateOperationsInput | string
    published_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type trackingCreateManyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    ad_cost: bigint | number
    parameter_name: string
    franchise_id?: string | null
    lecture_id: string
    medium_id: string
    merchant_id: string
    published_at?: Date | string | null
  }

  export type trackingUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    ad_cost?: BigIntFieldUpdateOperationsInput | bigint | number
    parameter_name?: StringFieldUpdateOperationsInput | string
    published_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type trackingUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    ad_cost?: BigIntFieldUpdateOperationsInput | bigint | number
    parameter_name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    lecture_id?: StringFieldUpdateOperationsInput | string
    medium_id?: StringFieldUpdateOperationsInput | string
    merchant_id?: StringFieldUpdateOperationsInput | string
    published_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type tracking_historyCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    franchise?: franchiseCreateNestedOneWithoutTracking_historyInput
    member: memberCreateNestedOneWithoutTracking_historyInput
    medium?: mediumCreateNestedOneWithoutTracking_historyInput
    merchant?: merchantCreateNestedOneWithoutTracking_historyInput
    lecture: lectureCreateNestedOneWithoutTracking_historyInput
  }

  export type tracking_historyUncheckedCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    franchise_id?: string | null
    lecture_id: string
    medium_id?: string | null
    member_id: string
    merchant_id?: string | null
  }

  export type tracking_historyUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise?: franchiseUpdateOneWithoutTracking_historyNestedInput
    member?: memberUpdateOneRequiredWithoutTracking_historyNestedInput
    medium?: mediumUpdateOneWithoutTracking_historyNestedInput
    merchant?: merchantUpdateOneWithoutTracking_historyNestedInput
    lecture?: lectureUpdateOneRequiredWithoutTracking_historyNestedInput
  }

  export type tracking_historyUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    lecture_id?: StringFieldUpdateOperationsInput | string
    medium_id?: NullableStringFieldUpdateOperationsInput | string | null
    member_id?: StringFieldUpdateOperationsInput | string
    merchant_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type tracking_historyCreateManyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    franchise_id?: string | null
    lecture_id: string
    medium_id?: string | null
    member_id: string
    merchant_id?: string | null
  }

  export type tracking_historyUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type tracking_historyUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    lecture_id?: StringFieldUpdateOperationsInput | string
    medium_id?: NullableStringFieldUpdateOperationsInput | string | null
    member_id?: StringFieldUpdateOperationsInput | string
    merchant_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type upload_fileCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    file_path?: string | null
    file_size?: bigint | number | null
    file_type?: string | null
    original_file_name?: string | null
    stored_file_name?: string | null
    franchise?: franchiseCreateNestedManyWithoutUpload_fileInput
  }

  export type upload_fileUncheckedCreateInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    file_path?: string | null
    file_size?: bigint | number | null
    file_type?: string | null
    original_file_name?: string | null
    stored_file_name?: string | null
    franchise?: franchiseUncheckedCreateNestedManyWithoutUpload_fileInput
  }

  export type upload_fileUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    file_path?: NullableStringFieldUpdateOperationsInput | string | null
    file_size?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    file_type?: NullableStringFieldUpdateOperationsInput | string | null
    original_file_name?: NullableStringFieldUpdateOperationsInput | string | null
    stored_file_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise?: franchiseUpdateManyWithoutUpload_fileNestedInput
  }

  export type upload_fileUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    file_path?: NullableStringFieldUpdateOperationsInput | string | null
    file_size?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    file_type?: NullableStringFieldUpdateOperationsInput | string | null
    original_file_name?: NullableStringFieldUpdateOperationsInput | string | null
    stored_file_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise?: franchiseUncheckedUpdateManyWithoutUpload_fileNestedInput
  }

  export type upload_fileCreateManyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    file_path?: string | null
    file_size?: bigint | number | null
    file_type?: string | null
    original_file_name?: string | null
    stored_file_name?: string | null
  }

  export type upload_fileUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    file_path?: NullableStringFieldUpdateOperationsInput | string | null
    file_size?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    file_type?: NullableStringFieldUpdateOperationsInput | string | null
    original_file_name?: NullableStringFieldUpdateOperationsInput | string | null
    stored_file_name?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type upload_fileUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    file_path?: NullableStringFieldUpdateOperationsInput | string | null
    file_size?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    file_type?: NullableStringFieldUpdateOperationsInput | string | null
    original_file_name?: NullableStringFieldUpdateOperationsInput | string | null
    stored_file_name?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type FranchiseNullableScalarRelationFilter = {
    is?: franchiseWhereInput | null
    isNot?: franchiseWhereInput | null
  }

  export type Customer_permissionListRelationFilter = {
    every?: customer_permissionWhereInput
    some?: customer_permissionWhereInput
    none?: customer_permissionWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type customer_permissionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type customerOrderByRelevanceInput = {
    fields: customerOrderByRelevanceFieldEnum | customerOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type customerCountOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    login_id?: SortOrder
    login_pw?: SortOrder
    name?: SortOrder
    role?: SortOrder
    tel_no?: SortOrder
    franchise_id?: SortOrder
  }

  export type customerMaxOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    login_id?: SortOrder
    login_pw?: SortOrder
    name?: SortOrder
    role?: SortOrder
    tel_no?: SortOrder
    franchise_id?: SortOrder
  }

  export type customerMinOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    login_id?: SortOrder
    login_pw?: SortOrder
    name?: SortOrder
    role?: SortOrder
    tel_no?: SortOrder
    franchise_id?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type CustomerNullableScalarRelationFilter = {
    is?: customerWhereInput | null
    isNot?: customerWhereInput | null
  }

  export type Customer_resource_permissionListRelationFilter = {
    every?: customer_resource_permissionWhereInput
    some?: customer_resource_permissionWhereInput
    none?: customer_resource_permissionWhereInput
  }

  export type customer_resource_permissionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type customer_permissionOrderByRelevanceInput = {
    fields: customer_permissionOrderByRelevanceFieldEnum | customer_permissionOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type customer_permissionCountOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    customer_id?: SortOrder
  }

  export type customer_permissionMaxOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    customer_id?: SortOrder
  }

  export type customer_permissionMinOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    customer_id?: SortOrder
  }

  export type Enumcustomer_resource_permission_resource_typeFilter<$PrismaModel = never> = {
    equals?: $Enums.customer_resource_permission_resource_type | Enumcustomer_resource_permission_resource_typeFieldRefInput<$PrismaModel>
    in?: $Enums.customer_resource_permission_resource_type[]
    notIn?: $Enums.customer_resource_permission_resource_type[]
    not?: NestedEnumcustomer_resource_permission_resource_typeFilter<$PrismaModel> | $Enums.customer_resource_permission_resource_type
  }

  export type Customer_permissionScalarRelationFilter = {
    is?: customer_permissionWhereInput
    isNot?: customer_permissionWhereInput
  }

  export type customer_resource_permissionOrderByRelevanceInput = {
    fields: customer_resource_permissionOrderByRelevanceFieldEnum | customer_resource_permissionOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type customer_resource_permissionCustomer_permission_idResource_typeResource_idCompoundUniqueInput = {
    customer_permission_id: string
    resource_type: $Enums.customer_resource_permission_resource_type
    resource_id: string
  }

  export type customer_resource_permissionCountOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    resource_id?: SortOrder
    resource_type?: SortOrder
    customer_permission_id?: SortOrder
  }

  export type customer_resource_permissionMaxOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    resource_id?: SortOrder
    resource_type?: SortOrder
    customer_permission_id?: SortOrder
  }

  export type customer_resource_permissionMinOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    resource_id?: SortOrder
    resource_type?: SortOrder
    customer_permission_id?: SortOrder
  }

  export type Enumcustomer_resource_permission_resource_typeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.customer_resource_permission_resource_type | Enumcustomer_resource_permission_resource_typeFieldRefInput<$PrismaModel>
    in?: $Enums.customer_resource_permission_resource_type[]
    notIn?: $Enums.customer_resource_permission_resource_type[]
    not?: NestedEnumcustomer_resource_permission_resource_typeWithAggregatesFilter<$PrismaModel> | $Enums.customer_resource_permission_resource_type
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumcustomer_resource_permission_resource_typeFilter<$PrismaModel>
    _max?: NestedEnumcustomer_resource_permission_resource_typeFilter<$PrismaModel>
  }

  export type CustomerListRelationFilter = {
    every?: customerWhereInput
    some?: customerWhereInput
    none?: customerWhereInput
  }

  export type Upload_fileNullableScalarRelationFilter = {
    is?: upload_fileWhereInput | null
    isNot?: upload_fileWhereInput | null
  }

  export type LectureListRelationFilter = {
    every?: lectureWhereInput
    some?: lectureWhereInput
    none?: lectureWhereInput
  }

  export type MediumListRelationFilter = {
    every?: mediumWhereInput
    some?: mediumWhereInput
    none?: mediumWhereInput
  }

  export type MemberListRelationFilter = {
    every?: memberWhereInput
    some?: memberWhereInput
    none?: memberWhereInput
  }

  export type MerchantListRelationFilter = {
    every?: merchantWhereInput
    some?: merchantWhereInput
    none?: merchantWhereInput
  }

  export type TeacherListRelationFilter = {
    every?: teacherWhereInput
    some?: teacherWhereInput
    none?: teacherWhereInput
  }

  export type TrackingListRelationFilter = {
    every?: trackingWhereInput
    some?: trackingWhereInput
    none?: trackingWhereInput
  }

  export type Tracking_historyListRelationFilter = {
    every?: tracking_historyWhereInput
    some?: tracking_historyWhereInput
    none?: tracking_historyWhereInput
  }

  export type customerOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type lectureOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type mediumOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type memberOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type merchantOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type teacherOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type trackingOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type tracking_historyOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type franchiseOrderByRelevanceInput = {
    fields: franchiseOrderByRelevanceFieldEnum | franchiseOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type franchiseCountOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    company_name?: SortOrder
    logo_img?: SortOrder
  }

  export type franchiseMaxOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    company_name?: SortOrder
    logo_img?: SortOrder
  }

  export type franchiseMinOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    company_name?: SortOrder
    logo_img?: SortOrder
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type TeacherNullableScalarRelationFilter = {
    is?: teacherWhereInput | null
    isNot?: teacherWhereInput | null
  }

  export type lectureOrderByRelevanceInput = {
    fields: lectureOrderByRelevanceFieldEnum | lectureOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type lectureCountOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    is_paid?: SortOrder
    landing_url?: SortOrder
    name?: SortOrder
    franchise_id?: SortOrder
    teacher_id?: SortOrder
  }

  export type lectureMaxOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    is_paid?: SortOrder
    landing_url?: SortOrder
    name?: SortOrder
    franchise_id?: SortOrder
    teacher_id?: SortOrder
  }

  export type lectureMinOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    is_paid?: SortOrder
    landing_url?: SortOrder
    name?: SortOrder
    franchise_id?: SortOrder
    teacher_id?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type mediumOrderByRelevanceInput = {
    fields: mediumOrderByRelevanceFieldEnum | mediumOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type mediumCountOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    name?: SortOrder
    franchise_id?: SortOrder
  }

  export type mediumMaxOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    name?: SortOrder
    franchise_id?: SortOrder
  }

  export type mediumMinOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    name?: SortOrder
    franchise_id?: SortOrder
  }

  export type memberOrderByRelevanceInput = {
    fields: memberOrderByRelevanceFieldEnum | memberOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type memberCountOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    billing_phone?: SortOrder
    first_name?: SortOrder
    franchise_id?: SortOrder
  }

  export type memberMaxOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    billing_phone?: SortOrder
    first_name?: SortOrder
    franchise_id?: SortOrder
  }

  export type memberMinOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    billing_phone?: SortOrder
    first_name?: SortOrder
    franchise_id?: SortOrder
  }

  export type merchantOrderByRelevanceInput = {
    fields: merchantOrderByRelevanceFieldEnum | merchantOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type merchantCountOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    name?: SortOrder
    franchise_id?: SortOrder
  }

  export type merchantMaxOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    name?: SortOrder
    franchise_id?: SortOrder
  }

  export type merchantMinOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    name?: SortOrder
    franchise_id?: SortOrder
  }

  export type teacherOrderByRelevanceInput = {
    fields: teacherOrderByRelevanceFieldEnum | teacherOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type teacherCountOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    name?: SortOrder
    franchise_id?: SortOrder
  }

  export type teacherMaxOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    name?: SortOrder
    franchise_id?: SortOrder
  }

  export type teacherMinOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    name?: SortOrder
    franchise_id?: SortOrder
  }

  export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[]
    notIn?: bigint[] | number[]
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type LectureScalarRelationFilter = {
    is?: lectureWhereInput
    isNot?: lectureWhereInput
  }

  export type MediumScalarRelationFilter = {
    is?: mediumWhereInput
    isNot?: mediumWhereInput
  }

  export type MerchantScalarRelationFilter = {
    is?: merchantWhereInput
    isNot?: merchantWhereInput
  }

  export type trackingOrderByRelevanceInput = {
    fields: trackingOrderByRelevanceFieldEnum | trackingOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type trackingCountOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    ad_cost?: SortOrder
    parameter_name?: SortOrder
    franchise_id?: SortOrder
    lecture_id?: SortOrder
    medium_id?: SortOrder
    merchant_id?: SortOrder
    published_at?: SortOrder
  }

  export type trackingAvgOrderByAggregateInput = {
    ad_cost?: SortOrder
  }

  export type trackingMaxOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    ad_cost?: SortOrder
    parameter_name?: SortOrder
    franchise_id?: SortOrder
    lecture_id?: SortOrder
    medium_id?: SortOrder
    merchant_id?: SortOrder
    published_at?: SortOrder
  }

  export type trackingMinOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    ad_cost?: SortOrder
    parameter_name?: SortOrder
    franchise_id?: SortOrder
    lecture_id?: SortOrder
    medium_id?: SortOrder
    merchant_id?: SortOrder
    published_at?: SortOrder
  }

  export type trackingSumOrderByAggregateInput = {
    ad_cost?: SortOrder
  }

  export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[]
    notIn?: bigint[] | number[]
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type MemberScalarRelationFilter = {
    is?: memberWhereInput
    isNot?: memberWhereInput
  }

  export type MediumNullableScalarRelationFilter = {
    is?: mediumWhereInput | null
    isNot?: mediumWhereInput | null
  }

  export type MerchantNullableScalarRelationFilter = {
    is?: merchantWhereInput | null
    isNot?: merchantWhereInput | null
  }

  export type tracking_historyOrderByRelevanceInput = {
    fields: tracking_historyOrderByRelevanceFieldEnum | tracking_historyOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type tracking_historyCountOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    inflow_url?: SortOrder
    ip?: SortOrder
    parameter_name?: SortOrder
    franchise_id?: SortOrder
    lecture_id?: SortOrder
    medium_id?: SortOrder
    member_id?: SortOrder
    merchant_id?: SortOrder
  }

  export type tracking_historyMaxOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    inflow_url?: SortOrder
    ip?: SortOrder
    parameter_name?: SortOrder
    franchise_id?: SortOrder
    lecture_id?: SortOrder
    medium_id?: SortOrder
    member_id?: SortOrder
    merchant_id?: SortOrder
  }

  export type tracking_historyMinOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    inflow_url?: SortOrder
    ip?: SortOrder
    parameter_name?: SortOrder
    franchise_id?: SortOrder
    lecture_id?: SortOrder
    medium_id?: SortOrder
    member_id?: SortOrder
    merchant_id?: SortOrder
  }

  export type BigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type FranchiseListRelationFilter = {
    every?: franchiseWhereInput
    some?: franchiseWhereInput
    none?: franchiseWhereInput
  }

  export type franchiseOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type upload_fileOrderByRelevanceInput = {
    fields: upload_fileOrderByRelevanceFieldEnum | upload_fileOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type upload_fileCountOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    file_path?: SortOrder
    file_size?: SortOrder
    file_type?: SortOrder
    original_file_name?: SortOrder
    stored_file_name?: SortOrder
  }

  export type upload_fileAvgOrderByAggregateInput = {
    file_size?: SortOrder
  }

  export type upload_fileMaxOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    file_path?: SortOrder
    file_size?: SortOrder
    file_type?: SortOrder
    original_file_name?: SortOrder
    stored_file_name?: SortOrder
  }

  export type upload_fileMinOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    file_path?: SortOrder
    file_size?: SortOrder
    file_type?: SortOrder
    original_file_name?: SortOrder
    stored_file_name?: SortOrder
  }

  export type upload_fileSumOrderByAggregateInput = {
    file_size?: SortOrder
  }

  export type BigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type franchiseCreateNestedOneWithoutCustomerInput = {
    create?: XOR<franchiseCreateWithoutCustomerInput, franchiseUncheckedCreateWithoutCustomerInput>
    connectOrCreate?: franchiseCreateOrConnectWithoutCustomerInput
    connect?: franchiseWhereUniqueInput
  }

  export type customer_permissionCreateNestedManyWithoutCustomerInput = {
    create?: XOR<customer_permissionCreateWithoutCustomerInput, customer_permissionUncheckedCreateWithoutCustomerInput> | customer_permissionCreateWithoutCustomerInput[] | customer_permissionUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: customer_permissionCreateOrConnectWithoutCustomerInput | customer_permissionCreateOrConnectWithoutCustomerInput[]
    createMany?: customer_permissionCreateManyCustomerInputEnvelope
    connect?: customer_permissionWhereUniqueInput | customer_permissionWhereUniqueInput[]
  }

  export type customer_permissionUncheckedCreateNestedManyWithoutCustomerInput = {
    create?: XOR<customer_permissionCreateWithoutCustomerInput, customer_permissionUncheckedCreateWithoutCustomerInput> | customer_permissionCreateWithoutCustomerInput[] | customer_permissionUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: customer_permissionCreateOrConnectWithoutCustomerInput | customer_permissionCreateOrConnectWithoutCustomerInput[]
    createMany?: customer_permissionCreateManyCustomerInputEnvelope
    connect?: customer_permissionWhereUniqueInput | customer_permissionWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type franchiseUpdateOneWithoutCustomerNestedInput = {
    create?: XOR<franchiseCreateWithoutCustomerInput, franchiseUncheckedCreateWithoutCustomerInput>
    connectOrCreate?: franchiseCreateOrConnectWithoutCustomerInput
    upsert?: franchiseUpsertWithoutCustomerInput
    disconnect?: franchiseWhereInput | boolean
    delete?: franchiseWhereInput | boolean
    connect?: franchiseWhereUniqueInput
    update?: XOR<XOR<franchiseUpdateToOneWithWhereWithoutCustomerInput, franchiseUpdateWithoutCustomerInput>, franchiseUncheckedUpdateWithoutCustomerInput>
  }

  export type customer_permissionUpdateManyWithoutCustomerNestedInput = {
    create?: XOR<customer_permissionCreateWithoutCustomerInput, customer_permissionUncheckedCreateWithoutCustomerInput> | customer_permissionCreateWithoutCustomerInput[] | customer_permissionUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: customer_permissionCreateOrConnectWithoutCustomerInput | customer_permissionCreateOrConnectWithoutCustomerInput[]
    upsert?: customer_permissionUpsertWithWhereUniqueWithoutCustomerInput | customer_permissionUpsertWithWhereUniqueWithoutCustomerInput[]
    createMany?: customer_permissionCreateManyCustomerInputEnvelope
    set?: customer_permissionWhereUniqueInput | customer_permissionWhereUniqueInput[]
    disconnect?: customer_permissionWhereUniqueInput | customer_permissionWhereUniqueInput[]
    delete?: customer_permissionWhereUniqueInput | customer_permissionWhereUniqueInput[]
    connect?: customer_permissionWhereUniqueInput | customer_permissionWhereUniqueInput[]
    update?: customer_permissionUpdateWithWhereUniqueWithoutCustomerInput | customer_permissionUpdateWithWhereUniqueWithoutCustomerInput[]
    updateMany?: customer_permissionUpdateManyWithWhereWithoutCustomerInput | customer_permissionUpdateManyWithWhereWithoutCustomerInput[]
    deleteMany?: customer_permissionScalarWhereInput | customer_permissionScalarWhereInput[]
  }

  export type customer_permissionUncheckedUpdateManyWithoutCustomerNestedInput = {
    create?: XOR<customer_permissionCreateWithoutCustomerInput, customer_permissionUncheckedCreateWithoutCustomerInput> | customer_permissionCreateWithoutCustomerInput[] | customer_permissionUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: customer_permissionCreateOrConnectWithoutCustomerInput | customer_permissionCreateOrConnectWithoutCustomerInput[]
    upsert?: customer_permissionUpsertWithWhereUniqueWithoutCustomerInput | customer_permissionUpsertWithWhereUniqueWithoutCustomerInput[]
    createMany?: customer_permissionCreateManyCustomerInputEnvelope
    set?: customer_permissionWhereUniqueInput | customer_permissionWhereUniqueInput[]
    disconnect?: customer_permissionWhereUniqueInput | customer_permissionWhereUniqueInput[]
    delete?: customer_permissionWhereUniqueInput | customer_permissionWhereUniqueInput[]
    connect?: customer_permissionWhereUniqueInput | customer_permissionWhereUniqueInput[]
    update?: customer_permissionUpdateWithWhereUniqueWithoutCustomerInput | customer_permissionUpdateWithWhereUniqueWithoutCustomerInput[]
    updateMany?: customer_permissionUpdateManyWithWhereWithoutCustomerInput | customer_permissionUpdateManyWithWhereWithoutCustomerInput[]
    deleteMany?: customer_permissionScalarWhereInput | customer_permissionScalarWhereInput[]
  }

  export type customerCreateNestedOneWithoutCustomer_permissionInput = {
    create?: XOR<customerCreateWithoutCustomer_permissionInput, customerUncheckedCreateWithoutCustomer_permissionInput>
    connectOrCreate?: customerCreateOrConnectWithoutCustomer_permissionInput
    connect?: customerWhereUniqueInput
  }

  export type customer_resource_permissionCreateNestedManyWithoutCustomer_permissionInput = {
    create?: XOR<customer_resource_permissionCreateWithoutCustomer_permissionInput, customer_resource_permissionUncheckedCreateWithoutCustomer_permissionInput> | customer_resource_permissionCreateWithoutCustomer_permissionInput[] | customer_resource_permissionUncheckedCreateWithoutCustomer_permissionInput[]
    connectOrCreate?: customer_resource_permissionCreateOrConnectWithoutCustomer_permissionInput | customer_resource_permissionCreateOrConnectWithoutCustomer_permissionInput[]
    createMany?: customer_resource_permissionCreateManyCustomer_permissionInputEnvelope
    connect?: customer_resource_permissionWhereUniqueInput | customer_resource_permissionWhereUniqueInput[]
  }

  export type customer_resource_permissionUncheckedCreateNestedManyWithoutCustomer_permissionInput = {
    create?: XOR<customer_resource_permissionCreateWithoutCustomer_permissionInput, customer_resource_permissionUncheckedCreateWithoutCustomer_permissionInput> | customer_resource_permissionCreateWithoutCustomer_permissionInput[] | customer_resource_permissionUncheckedCreateWithoutCustomer_permissionInput[]
    connectOrCreate?: customer_resource_permissionCreateOrConnectWithoutCustomer_permissionInput | customer_resource_permissionCreateOrConnectWithoutCustomer_permissionInput[]
    createMany?: customer_resource_permissionCreateManyCustomer_permissionInputEnvelope
    connect?: customer_resource_permissionWhereUniqueInput | customer_resource_permissionWhereUniqueInput[]
  }

  export type customerUpdateOneWithoutCustomer_permissionNestedInput = {
    create?: XOR<customerCreateWithoutCustomer_permissionInput, customerUncheckedCreateWithoutCustomer_permissionInput>
    connectOrCreate?: customerCreateOrConnectWithoutCustomer_permissionInput
    upsert?: customerUpsertWithoutCustomer_permissionInput
    disconnect?: customerWhereInput | boolean
    delete?: customerWhereInput | boolean
    connect?: customerWhereUniqueInput
    update?: XOR<XOR<customerUpdateToOneWithWhereWithoutCustomer_permissionInput, customerUpdateWithoutCustomer_permissionInput>, customerUncheckedUpdateWithoutCustomer_permissionInput>
  }

  export type customer_resource_permissionUpdateManyWithoutCustomer_permissionNestedInput = {
    create?: XOR<customer_resource_permissionCreateWithoutCustomer_permissionInput, customer_resource_permissionUncheckedCreateWithoutCustomer_permissionInput> | customer_resource_permissionCreateWithoutCustomer_permissionInput[] | customer_resource_permissionUncheckedCreateWithoutCustomer_permissionInput[]
    connectOrCreate?: customer_resource_permissionCreateOrConnectWithoutCustomer_permissionInput | customer_resource_permissionCreateOrConnectWithoutCustomer_permissionInput[]
    upsert?: customer_resource_permissionUpsertWithWhereUniqueWithoutCustomer_permissionInput | customer_resource_permissionUpsertWithWhereUniqueWithoutCustomer_permissionInput[]
    createMany?: customer_resource_permissionCreateManyCustomer_permissionInputEnvelope
    set?: customer_resource_permissionWhereUniqueInput | customer_resource_permissionWhereUniqueInput[]
    disconnect?: customer_resource_permissionWhereUniqueInput | customer_resource_permissionWhereUniqueInput[]
    delete?: customer_resource_permissionWhereUniqueInput | customer_resource_permissionWhereUniqueInput[]
    connect?: customer_resource_permissionWhereUniqueInput | customer_resource_permissionWhereUniqueInput[]
    update?: customer_resource_permissionUpdateWithWhereUniqueWithoutCustomer_permissionInput | customer_resource_permissionUpdateWithWhereUniqueWithoutCustomer_permissionInput[]
    updateMany?: customer_resource_permissionUpdateManyWithWhereWithoutCustomer_permissionInput | customer_resource_permissionUpdateManyWithWhereWithoutCustomer_permissionInput[]
    deleteMany?: customer_resource_permissionScalarWhereInput | customer_resource_permissionScalarWhereInput[]
  }

  export type customer_resource_permissionUncheckedUpdateManyWithoutCustomer_permissionNestedInput = {
    create?: XOR<customer_resource_permissionCreateWithoutCustomer_permissionInput, customer_resource_permissionUncheckedCreateWithoutCustomer_permissionInput> | customer_resource_permissionCreateWithoutCustomer_permissionInput[] | customer_resource_permissionUncheckedCreateWithoutCustomer_permissionInput[]
    connectOrCreate?: customer_resource_permissionCreateOrConnectWithoutCustomer_permissionInput | customer_resource_permissionCreateOrConnectWithoutCustomer_permissionInput[]
    upsert?: customer_resource_permissionUpsertWithWhereUniqueWithoutCustomer_permissionInput | customer_resource_permissionUpsertWithWhereUniqueWithoutCustomer_permissionInput[]
    createMany?: customer_resource_permissionCreateManyCustomer_permissionInputEnvelope
    set?: customer_resource_permissionWhereUniqueInput | customer_resource_permissionWhereUniqueInput[]
    disconnect?: customer_resource_permissionWhereUniqueInput | customer_resource_permissionWhereUniqueInput[]
    delete?: customer_resource_permissionWhereUniqueInput | customer_resource_permissionWhereUniqueInput[]
    connect?: customer_resource_permissionWhereUniqueInput | customer_resource_permissionWhereUniqueInput[]
    update?: customer_resource_permissionUpdateWithWhereUniqueWithoutCustomer_permissionInput | customer_resource_permissionUpdateWithWhereUniqueWithoutCustomer_permissionInput[]
    updateMany?: customer_resource_permissionUpdateManyWithWhereWithoutCustomer_permissionInput | customer_resource_permissionUpdateManyWithWhereWithoutCustomer_permissionInput[]
    deleteMany?: customer_resource_permissionScalarWhereInput | customer_resource_permissionScalarWhereInput[]
  }

  export type customer_permissionCreateNestedOneWithoutCustomer_resource_permissionInput = {
    create?: XOR<customer_permissionCreateWithoutCustomer_resource_permissionInput, customer_permissionUncheckedCreateWithoutCustomer_resource_permissionInput>
    connectOrCreate?: customer_permissionCreateOrConnectWithoutCustomer_resource_permissionInput
    connect?: customer_permissionWhereUniqueInput
  }

  export type Enumcustomer_resource_permission_resource_typeFieldUpdateOperationsInput = {
    set?: $Enums.customer_resource_permission_resource_type
  }

  export type customer_permissionUpdateOneRequiredWithoutCustomer_resource_permissionNestedInput = {
    create?: XOR<customer_permissionCreateWithoutCustomer_resource_permissionInput, customer_permissionUncheckedCreateWithoutCustomer_resource_permissionInput>
    connectOrCreate?: customer_permissionCreateOrConnectWithoutCustomer_resource_permissionInput
    upsert?: customer_permissionUpsertWithoutCustomer_resource_permissionInput
    connect?: customer_permissionWhereUniqueInput
    update?: XOR<XOR<customer_permissionUpdateToOneWithWhereWithoutCustomer_resource_permissionInput, customer_permissionUpdateWithoutCustomer_resource_permissionInput>, customer_permissionUncheckedUpdateWithoutCustomer_resource_permissionInput>
  }

  export type customerCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<customerCreateWithoutFranchiseInput, customerUncheckedCreateWithoutFranchiseInput> | customerCreateWithoutFranchiseInput[] | customerUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: customerCreateOrConnectWithoutFranchiseInput | customerCreateOrConnectWithoutFranchiseInput[]
    createMany?: customerCreateManyFranchiseInputEnvelope
    connect?: customerWhereUniqueInput | customerWhereUniqueInput[]
  }

  export type upload_fileCreateNestedOneWithoutFranchiseInput = {
    create?: XOR<upload_fileCreateWithoutFranchiseInput, upload_fileUncheckedCreateWithoutFranchiseInput>
    connectOrCreate?: upload_fileCreateOrConnectWithoutFranchiseInput
    connect?: upload_fileWhereUniqueInput
  }

  export type lectureCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<lectureCreateWithoutFranchiseInput, lectureUncheckedCreateWithoutFranchiseInput> | lectureCreateWithoutFranchiseInput[] | lectureUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: lectureCreateOrConnectWithoutFranchiseInput | lectureCreateOrConnectWithoutFranchiseInput[]
    createMany?: lectureCreateManyFranchiseInputEnvelope
    connect?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
  }

  export type mediumCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<mediumCreateWithoutFranchiseInput, mediumUncheckedCreateWithoutFranchiseInput> | mediumCreateWithoutFranchiseInput[] | mediumUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: mediumCreateOrConnectWithoutFranchiseInput | mediumCreateOrConnectWithoutFranchiseInput[]
    createMany?: mediumCreateManyFranchiseInputEnvelope
    connect?: mediumWhereUniqueInput | mediumWhereUniqueInput[]
  }

  export type memberCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<memberCreateWithoutFranchiseInput, memberUncheckedCreateWithoutFranchiseInput> | memberCreateWithoutFranchiseInput[] | memberUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: memberCreateOrConnectWithoutFranchiseInput | memberCreateOrConnectWithoutFranchiseInput[]
    createMany?: memberCreateManyFranchiseInputEnvelope
    connect?: memberWhereUniqueInput | memberWhereUniqueInput[]
  }

  export type merchantCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<merchantCreateWithoutFranchiseInput, merchantUncheckedCreateWithoutFranchiseInput> | merchantCreateWithoutFranchiseInput[] | merchantUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: merchantCreateOrConnectWithoutFranchiseInput | merchantCreateOrConnectWithoutFranchiseInput[]
    createMany?: merchantCreateManyFranchiseInputEnvelope
    connect?: merchantWhereUniqueInput | merchantWhereUniqueInput[]
  }

  export type teacherCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<teacherCreateWithoutFranchiseInput, teacherUncheckedCreateWithoutFranchiseInput> | teacherCreateWithoutFranchiseInput[] | teacherUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: teacherCreateOrConnectWithoutFranchiseInput | teacherCreateOrConnectWithoutFranchiseInput[]
    createMany?: teacherCreateManyFranchiseInputEnvelope
    connect?: teacherWhereUniqueInput | teacherWhereUniqueInput[]
  }

  export type trackingCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<trackingCreateWithoutFranchiseInput, trackingUncheckedCreateWithoutFranchiseInput> | trackingCreateWithoutFranchiseInput[] | trackingUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: trackingCreateOrConnectWithoutFranchiseInput | trackingCreateOrConnectWithoutFranchiseInput[]
    createMany?: trackingCreateManyFranchiseInputEnvelope
    connect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
  }

  export type tracking_historyCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<tracking_historyCreateWithoutFranchiseInput, tracking_historyUncheckedCreateWithoutFranchiseInput> | tracking_historyCreateWithoutFranchiseInput[] | tracking_historyUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutFranchiseInput | tracking_historyCreateOrConnectWithoutFranchiseInput[]
    createMany?: tracking_historyCreateManyFranchiseInputEnvelope
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
  }

  export type customerUncheckedCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<customerCreateWithoutFranchiseInput, customerUncheckedCreateWithoutFranchiseInput> | customerCreateWithoutFranchiseInput[] | customerUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: customerCreateOrConnectWithoutFranchiseInput | customerCreateOrConnectWithoutFranchiseInput[]
    createMany?: customerCreateManyFranchiseInputEnvelope
    connect?: customerWhereUniqueInput | customerWhereUniqueInput[]
  }

  export type lectureUncheckedCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<lectureCreateWithoutFranchiseInput, lectureUncheckedCreateWithoutFranchiseInput> | lectureCreateWithoutFranchiseInput[] | lectureUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: lectureCreateOrConnectWithoutFranchiseInput | lectureCreateOrConnectWithoutFranchiseInput[]
    createMany?: lectureCreateManyFranchiseInputEnvelope
    connect?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
  }

  export type mediumUncheckedCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<mediumCreateWithoutFranchiseInput, mediumUncheckedCreateWithoutFranchiseInput> | mediumCreateWithoutFranchiseInput[] | mediumUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: mediumCreateOrConnectWithoutFranchiseInput | mediumCreateOrConnectWithoutFranchiseInput[]
    createMany?: mediumCreateManyFranchiseInputEnvelope
    connect?: mediumWhereUniqueInput | mediumWhereUniqueInput[]
  }

  export type memberUncheckedCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<memberCreateWithoutFranchiseInput, memberUncheckedCreateWithoutFranchiseInput> | memberCreateWithoutFranchiseInput[] | memberUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: memberCreateOrConnectWithoutFranchiseInput | memberCreateOrConnectWithoutFranchiseInput[]
    createMany?: memberCreateManyFranchiseInputEnvelope
    connect?: memberWhereUniqueInput | memberWhereUniqueInput[]
  }

  export type merchantUncheckedCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<merchantCreateWithoutFranchiseInput, merchantUncheckedCreateWithoutFranchiseInput> | merchantCreateWithoutFranchiseInput[] | merchantUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: merchantCreateOrConnectWithoutFranchiseInput | merchantCreateOrConnectWithoutFranchiseInput[]
    createMany?: merchantCreateManyFranchiseInputEnvelope
    connect?: merchantWhereUniqueInput | merchantWhereUniqueInput[]
  }

  export type teacherUncheckedCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<teacherCreateWithoutFranchiseInput, teacherUncheckedCreateWithoutFranchiseInput> | teacherCreateWithoutFranchiseInput[] | teacherUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: teacherCreateOrConnectWithoutFranchiseInput | teacherCreateOrConnectWithoutFranchiseInput[]
    createMany?: teacherCreateManyFranchiseInputEnvelope
    connect?: teacherWhereUniqueInput | teacherWhereUniqueInput[]
  }

  export type trackingUncheckedCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<trackingCreateWithoutFranchiseInput, trackingUncheckedCreateWithoutFranchiseInput> | trackingCreateWithoutFranchiseInput[] | trackingUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: trackingCreateOrConnectWithoutFranchiseInput | trackingCreateOrConnectWithoutFranchiseInput[]
    createMany?: trackingCreateManyFranchiseInputEnvelope
    connect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
  }

  export type tracking_historyUncheckedCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<tracking_historyCreateWithoutFranchiseInput, tracking_historyUncheckedCreateWithoutFranchiseInput> | tracking_historyCreateWithoutFranchiseInput[] | tracking_historyUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutFranchiseInput | tracking_historyCreateOrConnectWithoutFranchiseInput[]
    createMany?: tracking_historyCreateManyFranchiseInputEnvelope
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
  }

  export type customerUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<customerCreateWithoutFranchiseInput, customerUncheckedCreateWithoutFranchiseInput> | customerCreateWithoutFranchiseInput[] | customerUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: customerCreateOrConnectWithoutFranchiseInput | customerCreateOrConnectWithoutFranchiseInput[]
    upsert?: customerUpsertWithWhereUniqueWithoutFranchiseInput | customerUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: customerCreateManyFranchiseInputEnvelope
    set?: customerWhereUniqueInput | customerWhereUniqueInput[]
    disconnect?: customerWhereUniqueInput | customerWhereUniqueInput[]
    delete?: customerWhereUniqueInput | customerWhereUniqueInput[]
    connect?: customerWhereUniqueInput | customerWhereUniqueInput[]
    update?: customerUpdateWithWhereUniqueWithoutFranchiseInput | customerUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: customerUpdateManyWithWhereWithoutFranchiseInput | customerUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: customerScalarWhereInput | customerScalarWhereInput[]
  }

  export type upload_fileUpdateOneWithoutFranchiseNestedInput = {
    create?: XOR<upload_fileCreateWithoutFranchiseInput, upload_fileUncheckedCreateWithoutFranchiseInput>
    connectOrCreate?: upload_fileCreateOrConnectWithoutFranchiseInput
    upsert?: upload_fileUpsertWithoutFranchiseInput
    disconnect?: upload_fileWhereInput | boolean
    delete?: upload_fileWhereInput | boolean
    connect?: upload_fileWhereUniqueInput
    update?: XOR<XOR<upload_fileUpdateToOneWithWhereWithoutFranchiseInput, upload_fileUpdateWithoutFranchiseInput>, upload_fileUncheckedUpdateWithoutFranchiseInput>
  }

  export type lectureUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<lectureCreateWithoutFranchiseInput, lectureUncheckedCreateWithoutFranchiseInput> | lectureCreateWithoutFranchiseInput[] | lectureUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: lectureCreateOrConnectWithoutFranchiseInput | lectureCreateOrConnectWithoutFranchiseInput[]
    upsert?: lectureUpsertWithWhereUniqueWithoutFranchiseInput | lectureUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: lectureCreateManyFranchiseInputEnvelope
    set?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
    disconnect?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
    delete?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
    connect?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
    update?: lectureUpdateWithWhereUniqueWithoutFranchiseInput | lectureUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: lectureUpdateManyWithWhereWithoutFranchiseInput | lectureUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: lectureScalarWhereInput | lectureScalarWhereInput[]
  }

  export type mediumUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<mediumCreateWithoutFranchiseInput, mediumUncheckedCreateWithoutFranchiseInput> | mediumCreateWithoutFranchiseInput[] | mediumUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: mediumCreateOrConnectWithoutFranchiseInput | mediumCreateOrConnectWithoutFranchiseInput[]
    upsert?: mediumUpsertWithWhereUniqueWithoutFranchiseInput | mediumUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: mediumCreateManyFranchiseInputEnvelope
    set?: mediumWhereUniqueInput | mediumWhereUniqueInput[]
    disconnect?: mediumWhereUniqueInput | mediumWhereUniqueInput[]
    delete?: mediumWhereUniqueInput | mediumWhereUniqueInput[]
    connect?: mediumWhereUniqueInput | mediumWhereUniqueInput[]
    update?: mediumUpdateWithWhereUniqueWithoutFranchiseInput | mediumUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: mediumUpdateManyWithWhereWithoutFranchiseInput | mediumUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: mediumScalarWhereInput | mediumScalarWhereInput[]
  }

  export type memberUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<memberCreateWithoutFranchiseInput, memberUncheckedCreateWithoutFranchiseInput> | memberCreateWithoutFranchiseInput[] | memberUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: memberCreateOrConnectWithoutFranchiseInput | memberCreateOrConnectWithoutFranchiseInput[]
    upsert?: memberUpsertWithWhereUniqueWithoutFranchiseInput | memberUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: memberCreateManyFranchiseInputEnvelope
    set?: memberWhereUniqueInput | memberWhereUniqueInput[]
    disconnect?: memberWhereUniqueInput | memberWhereUniqueInput[]
    delete?: memberWhereUniqueInput | memberWhereUniqueInput[]
    connect?: memberWhereUniqueInput | memberWhereUniqueInput[]
    update?: memberUpdateWithWhereUniqueWithoutFranchiseInput | memberUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: memberUpdateManyWithWhereWithoutFranchiseInput | memberUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: memberScalarWhereInput | memberScalarWhereInput[]
  }

  export type merchantUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<merchantCreateWithoutFranchiseInput, merchantUncheckedCreateWithoutFranchiseInput> | merchantCreateWithoutFranchiseInput[] | merchantUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: merchantCreateOrConnectWithoutFranchiseInput | merchantCreateOrConnectWithoutFranchiseInput[]
    upsert?: merchantUpsertWithWhereUniqueWithoutFranchiseInput | merchantUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: merchantCreateManyFranchiseInputEnvelope
    set?: merchantWhereUniqueInput | merchantWhereUniqueInput[]
    disconnect?: merchantWhereUniqueInput | merchantWhereUniqueInput[]
    delete?: merchantWhereUniqueInput | merchantWhereUniqueInput[]
    connect?: merchantWhereUniqueInput | merchantWhereUniqueInput[]
    update?: merchantUpdateWithWhereUniqueWithoutFranchiseInput | merchantUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: merchantUpdateManyWithWhereWithoutFranchiseInput | merchantUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: merchantScalarWhereInput | merchantScalarWhereInput[]
  }

  export type teacherUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<teacherCreateWithoutFranchiseInput, teacherUncheckedCreateWithoutFranchiseInput> | teacherCreateWithoutFranchiseInput[] | teacherUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: teacherCreateOrConnectWithoutFranchiseInput | teacherCreateOrConnectWithoutFranchiseInput[]
    upsert?: teacherUpsertWithWhereUniqueWithoutFranchiseInput | teacherUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: teacherCreateManyFranchiseInputEnvelope
    set?: teacherWhereUniqueInput | teacherWhereUniqueInput[]
    disconnect?: teacherWhereUniqueInput | teacherWhereUniqueInput[]
    delete?: teacherWhereUniqueInput | teacherWhereUniqueInput[]
    connect?: teacherWhereUniqueInput | teacherWhereUniqueInput[]
    update?: teacherUpdateWithWhereUniqueWithoutFranchiseInput | teacherUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: teacherUpdateManyWithWhereWithoutFranchiseInput | teacherUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: teacherScalarWhereInput | teacherScalarWhereInput[]
  }

  export type trackingUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<trackingCreateWithoutFranchiseInput, trackingUncheckedCreateWithoutFranchiseInput> | trackingCreateWithoutFranchiseInput[] | trackingUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: trackingCreateOrConnectWithoutFranchiseInput | trackingCreateOrConnectWithoutFranchiseInput[]
    upsert?: trackingUpsertWithWhereUniqueWithoutFranchiseInput | trackingUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: trackingCreateManyFranchiseInputEnvelope
    set?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    disconnect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    delete?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    connect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    update?: trackingUpdateWithWhereUniqueWithoutFranchiseInput | trackingUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: trackingUpdateManyWithWhereWithoutFranchiseInput | trackingUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: trackingScalarWhereInput | trackingScalarWhereInput[]
  }

  export type tracking_historyUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<tracking_historyCreateWithoutFranchiseInput, tracking_historyUncheckedCreateWithoutFranchiseInput> | tracking_historyCreateWithoutFranchiseInput[] | tracking_historyUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutFranchiseInput | tracking_historyCreateOrConnectWithoutFranchiseInput[]
    upsert?: tracking_historyUpsertWithWhereUniqueWithoutFranchiseInput | tracking_historyUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: tracking_historyCreateManyFranchiseInputEnvelope
    set?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    disconnect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    delete?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    update?: tracking_historyUpdateWithWhereUniqueWithoutFranchiseInput | tracking_historyUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: tracking_historyUpdateManyWithWhereWithoutFranchiseInput | tracking_historyUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: tracking_historyScalarWhereInput | tracking_historyScalarWhereInput[]
  }

  export type customerUncheckedUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<customerCreateWithoutFranchiseInput, customerUncheckedCreateWithoutFranchiseInput> | customerCreateWithoutFranchiseInput[] | customerUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: customerCreateOrConnectWithoutFranchiseInput | customerCreateOrConnectWithoutFranchiseInput[]
    upsert?: customerUpsertWithWhereUniqueWithoutFranchiseInput | customerUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: customerCreateManyFranchiseInputEnvelope
    set?: customerWhereUniqueInput | customerWhereUniqueInput[]
    disconnect?: customerWhereUniqueInput | customerWhereUniqueInput[]
    delete?: customerWhereUniqueInput | customerWhereUniqueInput[]
    connect?: customerWhereUniqueInput | customerWhereUniqueInput[]
    update?: customerUpdateWithWhereUniqueWithoutFranchiseInput | customerUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: customerUpdateManyWithWhereWithoutFranchiseInput | customerUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: customerScalarWhereInput | customerScalarWhereInput[]
  }

  export type lectureUncheckedUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<lectureCreateWithoutFranchiseInput, lectureUncheckedCreateWithoutFranchiseInput> | lectureCreateWithoutFranchiseInput[] | lectureUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: lectureCreateOrConnectWithoutFranchiseInput | lectureCreateOrConnectWithoutFranchiseInput[]
    upsert?: lectureUpsertWithWhereUniqueWithoutFranchiseInput | lectureUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: lectureCreateManyFranchiseInputEnvelope
    set?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
    disconnect?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
    delete?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
    connect?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
    update?: lectureUpdateWithWhereUniqueWithoutFranchiseInput | lectureUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: lectureUpdateManyWithWhereWithoutFranchiseInput | lectureUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: lectureScalarWhereInput | lectureScalarWhereInput[]
  }

  export type mediumUncheckedUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<mediumCreateWithoutFranchiseInput, mediumUncheckedCreateWithoutFranchiseInput> | mediumCreateWithoutFranchiseInput[] | mediumUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: mediumCreateOrConnectWithoutFranchiseInput | mediumCreateOrConnectWithoutFranchiseInput[]
    upsert?: mediumUpsertWithWhereUniqueWithoutFranchiseInput | mediumUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: mediumCreateManyFranchiseInputEnvelope
    set?: mediumWhereUniqueInput | mediumWhereUniqueInput[]
    disconnect?: mediumWhereUniqueInput | mediumWhereUniqueInput[]
    delete?: mediumWhereUniqueInput | mediumWhereUniqueInput[]
    connect?: mediumWhereUniqueInput | mediumWhereUniqueInput[]
    update?: mediumUpdateWithWhereUniqueWithoutFranchiseInput | mediumUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: mediumUpdateManyWithWhereWithoutFranchiseInput | mediumUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: mediumScalarWhereInput | mediumScalarWhereInput[]
  }

  export type memberUncheckedUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<memberCreateWithoutFranchiseInput, memberUncheckedCreateWithoutFranchiseInput> | memberCreateWithoutFranchiseInput[] | memberUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: memberCreateOrConnectWithoutFranchiseInput | memberCreateOrConnectWithoutFranchiseInput[]
    upsert?: memberUpsertWithWhereUniqueWithoutFranchiseInput | memberUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: memberCreateManyFranchiseInputEnvelope
    set?: memberWhereUniqueInput | memberWhereUniqueInput[]
    disconnect?: memberWhereUniqueInput | memberWhereUniqueInput[]
    delete?: memberWhereUniqueInput | memberWhereUniqueInput[]
    connect?: memberWhereUniqueInput | memberWhereUniqueInput[]
    update?: memberUpdateWithWhereUniqueWithoutFranchiseInput | memberUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: memberUpdateManyWithWhereWithoutFranchiseInput | memberUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: memberScalarWhereInput | memberScalarWhereInput[]
  }

  export type merchantUncheckedUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<merchantCreateWithoutFranchiseInput, merchantUncheckedCreateWithoutFranchiseInput> | merchantCreateWithoutFranchiseInput[] | merchantUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: merchantCreateOrConnectWithoutFranchiseInput | merchantCreateOrConnectWithoutFranchiseInput[]
    upsert?: merchantUpsertWithWhereUniqueWithoutFranchiseInput | merchantUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: merchantCreateManyFranchiseInputEnvelope
    set?: merchantWhereUniqueInput | merchantWhereUniqueInput[]
    disconnect?: merchantWhereUniqueInput | merchantWhereUniqueInput[]
    delete?: merchantWhereUniqueInput | merchantWhereUniqueInput[]
    connect?: merchantWhereUniqueInput | merchantWhereUniqueInput[]
    update?: merchantUpdateWithWhereUniqueWithoutFranchiseInput | merchantUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: merchantUpdateManyWithWhereWithoutFranchiseInput | merchantUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: merchantScalarWhereInput | merchantScalarWhereInput[]
  }

  export type teacherUncheckedUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<teacherCreateWithoutFranchiseInput, teacherUncheckedCreateWithoutFranchiseInput> | teacherCreateWithoutFranchiseInput[] | teacherUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: teacherCreateOrConnectWithoutFranchiseInput | teacherCreateOrConnectWithoutFranchiseInput[]
    upsert?: teacherUpsertWithWhereUniqueWithoutFranchiseInput | teacherUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: teacherCreateManyFranchiseInputEnvelope
    set?: teacherWhereUniqueInput | teacherWhereUniqueInput[]
    disconnect?: teacherWhereUniqueInput | teacherWhereUniqueInput[]
    delete?: teacherWhereUniqueInput | teacherWhereUniqueInput[]
    connect?: teacherWhereUniqueInput | teacherWhereUniqueInput[]
    update?: teacherUpdateWithWhereUniqueWithoutFranchiseInput | teacherUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: teacherUpdateManyWithWhereWithoutFranchiseInput | teacherUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: teacherScalarWhereInput | teacherScalarWhereInput[]
  }

  export type trackingUncheckedUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<trackingCreateWithoutFranchiseInput, trackingUncheckedCreateWithoutFranchiseInput> | trackingCreateWithoutFranchiseInput[] | trackingUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: trackingCreateOrConnectWithoutFranchiseInput | trackingCreateOrConnectWithoutFranchiseInput[]
    upsert?: trackingUpsertWithWhereUniqueWithoutFranchiseInput | trackingUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: trackingCreateManyFranchiseInputEnvelope
    set?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    disconnect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    delete?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    connect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    update?: trackingUpdateWithWhereUniqueWithoutFranchiseInput | trackingUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: trackingUpdateManyWithWhereWithoutFranchiseInput | trackingUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: trackingScalarWhereInput | trackingScalarWhereInput[]
  }

  export type tracking_historyUncheckedUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<tracking_historyCreateWithoutFranchiseInput, tracking_historyUncheckedCreateWithoutFranchiseInput> | tracking_historyCreateWithoutFranchiseInput[] | tracking_historyUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutFranchiseInput | tracking_historyCreateOrConnectWithoutFranchiseInput[]
    upsert?: tracking_historyUpsertWithWhereUniqueWithoutFranchiseInput | tracking_historyUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: tracking_historyCreateManyFranchiseInputEnvelope
    set?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    disconnect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    delete?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    update?: tracking_historyUpdateWithWhereUniqueWithoutFranchiseInput | tracking_historyUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: tracking_historyUpdateManyWithWhereWithoutFranchiseInput | tracking_historyUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: tracking_historyScalarWhereInput | tracking_historyScalarWhereInput[]
  }

  export type teacherCreateNestedOneWithoutLectureInput = {
    create?: XOR<teacherCreateWithoutLectureInput, teacherUncheckedCreateWithoutLectureInput>
    connectOrCreate?: teacherCreateOrConnectWithoutLectureInput
    connect?: teacherWhereUniqueInput
  }

  export type franchiseCreateNestedOneWithoutLectureInput = {
    create?: XOR<franchiseCreateWithoutLectureInput, franchiseUncheckedCreateWithoutLectureInput>
    connectOrCreate?: franchiseCreateOrConnectWithoutLectureInput
    connect?: franchiseWhereUniqueInput
  }

  export type trackingCreateNestedManyWithoutLectureInput = {
    create?: XOR<trackingCreateWithoutLectureInput, trackingUncheckedCreateWithoutLectureInput> | trackingCreateWithoutLectureInput[] | trackingUncheckedCreateWithoutLectureInput[]
    connectOrCreate?: trackingCreateOrConnectWithoutLectureInput | trackingCreateOrConnectWithoutLectureInput[]
    createMany?: trackingCreateManyLectureInputEnvelope
    connect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
  }

  export type tracking_historyCreateNestedManyWithoutLectureInput = {
    create?: XOR<tracking_historyCreateWithoutLectureInput, tracking_historyUncheckedCreateWithoutLectureInput> | tracking_historyCreateWithoutLectureInput[] | tracking_historyUncheckedCreateWithoutLectureInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutLectureInput | tracking_historyCreateOrConnectWithoutLectureInput[]
    createMany?: tracking_historyCreateManyLectureInputEnvelope
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
  }

  export type trackingUncheckedCreateNestedManyWithoutLectureInput = {
    create?: XOR<trackingCreateWithoutLectureInput, trackingUncheckedCreateWithoutLectureInput> | trackingCreateWithoutLectureInput[] | trackingUncheckedCreateWithoutLectureInput[]
    connectOrCreate?: trackingCreateOrConnectWithoutLectureInput | trackingCreateOrConnectWithoutLectureInput[]
    createMany?: trackingCreateManyLectureInputEnvelope
    connect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
  }

  export type tracking_historyUncheckedCreateNestedManyWithoutLectureInput = {
    create?: XOR<tracking_historyCreateWithoutLectureInput, tracking_historyUncheckedCreateWithoutLectureInput> | tracking_historyCreateWithoutLectureInput[] | tracking_historyUncheckedCreateWithoutLectureInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutLectureInput | tracking_historyCreateOrConnectWithoutLectureInput[]
    createMany?: tracking_historyCreateManyLectureInputEnvelope
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type teacherUpdateOneWithoutLectureNestedInput = {
    create?: XOR<teacherCreateWithoutLectureInput, teacherUncheckedCreateWithoutLectureInput>
    connectOrCreate?: teacherCreateOrConnectWithoutLectureInput
    upsert?: teacherUpsertWithoutLectureInput
    disconnect?: teacherWhereInput | boolean
    delete?: teacherWhereInput | boolean
    connect?: teacherWhereUniqueInput
    update?: XOR<XOR<teacherUpdateToOneWithWhereWithoutLectureInput, teacherUpdateWithoutLectureInput>, teacherUncheckedUpdateWithoutLectureInput>
  }

  export type franchiseUpdateOneWithoutLectureNestedInput = {
    create?: XOR<franchiseCreateWithoutLectureInput, franchiseUncheckedCreateWithoutLectureInput>
    connectOrCreate?: franchiseCreateOrConnectWithoutLectureInput
    upsert?: franchiseUpsertWithoutLectureInput
    disconnect?: franchiseWhereInput | boolean
    delete?: franchiseWhereInput | boolean
    connect?: franchiseWhereUniqueInput
    update?: XOR<XOR<franchiseUpdateToOneWithWhereWithoutLectureInput, franchiseUpdateWithoutLectureInput>, franchiseUncheckedUpdateWithoutLectureInput>
  }

  export type trackingUpdateManyWithoutLectureNestedInput = {
    create?: XOR<trackingCreateWithoutLectureInput, trackingUncheckedCreateWithoutLectureInput> | trackingCreateWithoutLectureInput[] | trackingUncheckedCreateWithoutLectureInput[]
    connectOrCreate?: trackingCreateOrConnectWithoutLectureInput | trackingCreateOrConnectWithoutLectureInput[]
    upsert?: trackingUpsertWithWhereUniqueWithoutLectureInput | trackingUpsertWithWhereUniqueWithoutLectureInput[]
    createMany?: trackingCreateManyLectureInputEnvelope
    set?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    disconnect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    delete?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    connect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    update?: trackingUpdateWithWhereUniqueWithoutLectureInput | trackingUpdateWithWhereUniqueWithoutLectureInput[]
    updateMany?: trackingUpdateManyWithWhereWithoutLectureInput | trackingUpdateManyWithWhereWithoutLectureInput[]
    deleteMany?: trackingScalarWhereInput | trackingScalarWhereInput[]
  }

  export type tracking_historyUpdateManyWithoutLectureNestedInput = {
    create?: XOR<tracking_historyCreateWithoutLectureInput, tracking_historyUncheckedCreateWithoutLectureInput> | tracking_historyCreateWithoutLectureInput[] | tracking_historyUncheckedCreateWithoutLectureInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutLectureInput | tracking_historyCreateOrConnectWithoutLectureInput[]
    upsert?: tracking_historyUpsertWithWhereUniqueWithoutLectureInput | tracking_historyUpsertWithWhereUniqueWithoutLectureInput[]
    createMany?: tracking_historyCreateManyLectureInputEnvelope
    set?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    disconnect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    delete?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    update?: tracking_historyUpdateWithWhereUniqueWithoutLectureInput | tracking_historyUpdateWithWhereUniqueWithoutLectureInput[]
    updateMany?: tracking_historyUpdateManyWithWhereWithoutLectureInput | tracking_historyUpdateManyWithWhereWithoutLectureInput[]
    deleteMany?: tracking_historyScalarWhereInput | tracking_historyScalarWhereInput[]
  }

  export type trackingUncheckedUpdateManyWithoutLectureNestedInput = {
    create?: XOR<trackingCreateWithoutLectureInput, trackingUncheckedCreateWithoutLectureInput> | trackingCreateWithoutLectureInput[] | trackingUncheckedCreateWithoutLectureInput[]
    connectOrCreate?: trackingCreateOrConnectWithoutLectureInput | trackingCreateOrConnectWithoutLectureInput[]
    upsert?: trackingUpsertWithWhereUniqueWithoutLectureInput | trackingUpsertWithWhereUniqueWithoutLectureInput[]
    createMany?: trackingCreateManyLectureInputEnvelope
    set?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    disconnect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    delete?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    connect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    update?: trackingUpdateWithWhereUniqueWithoutLectureInput | trackingUpdateWithWhereUniqueWithoutLectureInput[]
    updateMany?: trackingUpdateManyWithWhereWithoutLectureInput | trackingUpdateManyWithWhereWithoutLectureInput[]
    deleteMany?: trackingScalarWhereInput | trackingScalarWhereInput[]
  }

  export type tracking_historyUncheckedUpdateManyWithoutLectureNestedInput = {
    create?: XOR<tracking_historyCreateWithoutLectureInput, tracking_historyUncheckedCreateWithoutLectureInput> | tracking_historyCreateWithoutLectureInput[] | tracking_historyUncheckedCreateWithoutLectureInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutLectureInput | tracking_historyCreateOrConnectWithoutLectureInput[]
    upsert?: tracking_historyUpsertWithWhereUniqueWithoutLectureInput | tracking_historyUpsertWithWhereUniqueWithoutLectureInput[]
    createMany?: tracking_historyCreateManyLectureInputEnvelope
    set?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    disconnect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    delete?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    update?: tracking_historyUpdateWithWhereUniqueWithoutLectureInput | tracking_historyUpdateWithWhereUniqueWithoutLectureInput[]
    updateMany?: tracking_historyUpdateManyWithWhereWithoutLectureInput | tracking_historyUpdateManyWithWhereWithoutLectureInput[]
    deleteMany?: tracking_historyScalarWhereInput | tracking_historyScalarWhereInput[]
  }

  export type franchiseCreateNestedOneWithoutMediumInput = {
    create?: XOR<franchiseCreateWithoutMediumInput, franchiseUncheckedCreateWithoutMediumInput>
    connectOrCreate?: franchiseCreateOrConnectWithoutMediumInput
    connect?: franchiseWhereUniqueInput
  }

  export type trackingCreateNestedManyWithoutMediumInput = {
    create?: XOR<trackingCreateWithoutMediumInput, trackingUncheckedCreateWithoutMediumInput> | trackingCreateWithoutMediumInput[] | trackingUncheckedCreateWithoutMediumInput[]
    connectOrCreate?: trackingCreateOrConnectWithoutMediumInput | trackingCreateOrConnectWithoutMediumInput[]
    createMany?: trackingCreateManyMediumInputEnvelope
    connect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
  }

  export type tracking_historyCreateNestedManyWithoutMediumInput = {
    create?: XOR<tracking_historyCreateWithoutMediumInput, tracking_historyUncheckedCreateWithoutMediumInput> | tracking_historyCreateWithoutMediumInput[] | tracking_historyUncheckedCreateWithoutMediumInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutMediumInput | tracking_historyCreateOrConnectWithoutMediumInput[]
    createMany?: tracking_historyCreateManyMediumInputEnvelope
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
  }

  export type trackingUncheckedCreateNestedManyWithoutMediumInput = {
    create?: XOR<trackingCreateWithoutMediumInput, trackingUncheckedCreateWithoutMediumInput> | trackingCreateWithoutMediumInput[] | trackingUncheckedCreateWithoutMediumInput[]
    connectOrCreate?: trackingCreateOrConnectWithoutMediumInput | trackingCreateOrConnectWithoutMediumInput[]
    createMany?: trackingCreateManyMediumInputEnvelope
    connect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
  }

  export type tracking_historyUncheckedCreateNestedManyWithoutMediumInput = {
    create?: XOR<tracking_historyCreateWithoutMediumInput, tracking_historyUncheckedCreateWithoutMediumInput> | tracking_historyCreateWithoutMediumInput[] | tracking_historyUncheckedCreateWithoutMediumInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutMediumInput | tracking_historyCreateOrConnectWithoutMediumInput[]
    createMany?: tracking_historyCreateManyMediumInputEnvelope
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
  }

  export type franchiseUpdateOneWithoutMediumNestedInput = {
    create?: XOR<franchiseCreateWithoutMediumInput, franchiseUncheckedCreateWithoutMediumInput>
    connectOrCreate?: franchiseCreateOrConnectWithoutMediumInput
    upsert?: franchiseUpsertWithoutMediumInput
    disconnect?: franchiseWhereInput | boolean
    delete?: franchiseWhereInput | boolean
    connect?: franchiseWhereUniqueInput
    update?: XOR<XOR<franchiseUpdateToOneWithWhereWithoutMediumInput, franchiseUpdateWithoutMediumInput>, franchiseUncheckedUpdateWithoutMediumInput>
  }

  export type trackingUpdateManyWithoutMediumNestedInput = {
    create?: XOR<trackingCreateWithoutMediumInput, trackingUncheckedCreateWithoutMediumInput> | trackingCreateWithoutMediumInput[] | trackingUncheckedCreateWithoutMediumInput[]
    connectOrCreate?: trackingCreateOrConnectWithoutMediumInput | trackingCreateOrConnectWithoutMediumInput[]
    upsert?: trackingUpsertWithWhereUniqueWithoutMediumInput | trackingUpsertWithWhereUniqueWithoutMediumInput[]
    createMany?: trackingCreateManyMediumInputEnvelope
    set?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    disconnect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    delete?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    connect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    update?: trackingUpdateWithWhereUniqueWithoutMediumInput | trackingUpdateWithWhereUniqueWithoutMediumInput[]
    updateMany?: trackingUpdateManyWithWhereWithoutMediumInput | trackingUpdateManyWithWhereWithoutMediumInput[]
    deleteMany?: trackingScalarWhereInput | trackingScalarWhereInput[]
  }

  export type tracking_historyUpdateManyWithoutMediumNestedInput = {
    create?: XOR<tracking_historyCreateWithoutMediumInput, tracking_historyUncheckedCreateWithoutMediumInput> | tracking_historyCreateWithoutMediumInput[] | tracking_historyUncheckedCreateWithoutMediumInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutMediumInput | tracking_historyCreateOrConnectWithoutMediumInput[]
    upsert?: tracking_historyUpsertWithWhereUniqueWithoutMediumInput | tracking_historyUpsertWithWhereUniqueWithoutMediumInput[]
    createMany?: tracking_historyCreateManyMediumInputEnvelope
    set?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    disconnect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    delete?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    update?: tracking_historyUpdateWithWhereUniqueWithoutMediumInput | tracking_historyUpdateWithWhereUniqueWithoutMediumInput[]
    updateMany?: tracking_historyUpdateManyWithWhereWithoutMediumInput | tracking_historyUpdateManyWithWhereWithoutMediumInput[]
    deleteMany?: tracking_historyScalarWhereInput | tracking_historyScalarWhereInput[]
  }

  export type trackingUncheckedUpdateManyWithoutMediumNestedInput = {
    create?: XOR<trackingCreateWithoutMediumInput, trackingUncheckedCreateWithoutMediumInput> | trackingCreateWithoutMediumInput[] | trackingUncheckedCreateWithoutMediumInput[]
    connectOrCreate?: trackingCreateOrConnectWithoutMediumInput | trackingCreateOrConnectWithoutMediumInput[]
    upsert?: trackingUpsertWithWhereUniqueWithoutMediumInput | trackingUpsertWithWhereUniqueWithoutMediumInput[]
    createMany?: trackingCreateManyMediumInputEnvelope
    set?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    disconnect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    delete?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    connect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    update?: trackingUpdateWithWhereUniqueWithoutMediumInput | trackingUpdateWithWhereUniqueWithoutMediumInput[]
    updateMany?: trackingUpdateManyWithWhereWithoutMediumInput | trackingUpdateManyWithWhereWithoutMediumInput[]
    deleteMany?: trackingScalarWhereInput | trackingScalarWhereInput[]
  }

  export type tracking_historyUncheckedUpdateManyWithoutMediumNestedInput = {
    create?: XOR<tracking_historyCreateWithoutMediumInput, tracking_historyUncheckedCreateWithoutMediumInput> | tracking_historyCreateWithoutMediumInput[] | tracking_historyUncheckedCreateWithoutMediumInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutMediumInput | tracking_historyCreateOrConnectWithoutMediumInput[]
    upsert?: tracking_historyUpsertWithWhereUniqueWithoutMediumInput | tracking_historyUpsertWithWhereUniqueWithoutMediumInput[]
    createMany?: tracking_historyCreateManyMediumInputEnvelope
    set?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    disconnect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    delete?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    update?: tracking_historyUpdateWithWhereUniqueWithoutMediumInput | tracking_historyUpdateWithWhereUniqueWithoutMediumInput[]
    updateMany?: tracking_historyUpdateManyWithWhereWithoutMediumInput | tracking_historyUpdateManyWithWhereWithoutMediumInput[]
    deleteMany?: tracking_historyScalarWhereInput | tracking_historyScalarWhereInput[]
  }

  export type franchiseCreateNestedOneWithoutMemberInput = {
    create?: XOR<franchiseCreateWithoutMemberInput, franchiseUncheckedCreateWithoutMemberInput>
    connectOrCreate?: franchiseCreateOrConnectWithoutMemberInput
    connect?: franchiseWhereUniqueInput
  }

  export type tracking_historyCreateNestedManyWithoutMemberInput = {
    create?: XOR<tracking_historyCreateWithoutMemberInput, tracking_historyUncheckedCreateWithoutMemberInput> | tracking_historyCreateWithoutMemberInput[] | tracking_historyUncheckedCreateWithoutMemberInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutMemberInput | tracking_historyCreateOrConnectWithoutMemberInput[]
    createMany?: tracking_historyCreateManyMemberInputEnvelope
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
  }

  export type tracking_historyUncheckedCreateNestedManyWithoutMemberInput = {
    create?: XOR<tracking_historyCreateWithoutMemberInput, tracking_historyUncheckedCreateWithoutMemberInput> | tracking_historyCreateWithoutMemberInput[] | tracking_historyUncheckedCreateWithoutMemberInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutMemberInput | tracking_historyCreateOrConnectWithoutMemberInput[]
    createMany?: tracking_historyCreateManyMemberInputEnvelope
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
  }

  export type franchiseUpdateOneWithoutMemberNestedInput = {
    create?: XOR<franchiseCreateWithoutMemberInput, franchiseUncheckedCreateWithoutMemberInput>
    connectOrCreate?: franchiseCreateOrConnectWithoutMemberInput
    upsert?: franchiseUpsertWithoutMemberInput
    disconnect?: franchiseWhereInput | boolean
    delete?: franchiseWhereInput | boolean
    connect?: franchiseWhereUniqueInput
    update?: XOR<XOR<franchiseUpdateToOneWithWhereWithoutMemberInput, franchiseUpdateWithoutMemberInput>, franchiseUncheckedUpdateWithoutMemberInput>
  }

  export type tracking_historyUpdateManyWithoutMemberNestedInput = {
    create?: XOR<tracking_historyCreateWithoutMemberInput, tracking_historyUncheckedCreateWithoutMemberInput> | tracking_historyCreateWithoutMemberInput[] | tracking_historyUncheckedCreateWithoutMemberInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutMemberInput | tracking_historyCreateOrConnectWithoutMemberInput[]
    upsert?: tracking_historyUpsertWithWhereUniqueWithoutMemberInput | tracking_historyUpsertWithWhereUniqueWithoutMemberInput[]
    createMany?: tracking_historyCreateManyMemberInputEnvelope
    set?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    disconnect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    delete?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    update?: tracking_historyUpdateWithWhereUniqueWithoutMemberInput | tracking_historyUpdateWithWhereUniqueWithoutMemberInput[]
    updateMany?: tracking_historyUpdateManyWithWhereWithoutMemberInput | tracking_historyUpdateManyWithWhereWithoutMemberInput[]
    deleteMany?: tracking_historyScalarWhereInput | tracking_historyScalarWhereInput[]
  }

  export type tracking_historyUncheckedUpdateManyWithoutMemberNestedInput = {
    create?: XOR<tracking_historyCreateWithoutMemberInput, tracking_historyUncheckedCreateWithoutMemberInput> | tracking_historyCreateWithoutMemberInput[] | tracking_historyUncheckedCreateWithoutMemberInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutMemberInput | tracking_historyCreateOrConnectWithoutMemberInput[]
    upsert?: tracking_historyUpsertWithWhereUniqueWithoutMemberInput | tracking_historyUpsertWithWhereUniqueWithoutMemberInput[]
    createMany?: tracking_historyCreateManyMemberInputEnvelope
    set?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    disconnect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    delete?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    update?: tracking_historyUpdateWithWhereUniqueWithoutMemberInput | tracking_historyUpdateWithWhereUniqueWithoutMemberInput[]
    updateMany?: tracking_historyUpdateManyWithWhereWithoutMemberInput | tracking_historyUpdateManyWithWhereWithoutMemberInput[]
    deleteMany?: tracking_historyScalarWhereInput | tracking_historyScalarWhereInput[]
  }

  export type franchiseCreateNestedOneWithoutMerchantInput = {
    create?: XOR<franchiseCreateWithoutMerchantInput, franchiseUncheckedCreateWithoutMerchantInput>
    connectOrCreate?: franchiseCreateOrConnectWithoutMerchantInput
    connect?: franchiseWhereUniqueInput
  }

  export type trackingCreateNestedManyWithoutMerchantInput = {
    create?: XOR<trackingCreateWithoutMerchantInput, trackingUncheckedCreateWithoutMerchantInput> | trackingCreateWithoutMerchantInput[] | trackingUncheckedCreateWithoutMerchantInput[]
    connectOrCreate?: trackingCreateOrConnectWithoutMerchantInput | trackingCreateOrConnectWithoutMerchantInput[]
    createMany?: trackingCreateManyMerchantInputEnvelope
    connect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
  }

  export type tracking_historyCreateNestedManyWithoutMerchantInput = {
    create?: XOR<tracking_historyCreateWithoutMerchantInput, tracking_historyUncheckedCreateWithoutMerchantInput> | tracking_historyCreateWithoutMerchantInput[] | tracking_historyUncheckedCreateWithoutMerchantInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutMerchantInput | tracking_historyCreateOrConnectWithoutMerchantInput[]
    createMany?: tracking_historyCreateManyMerchantInputEnvelope
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
  }

  export type trackingUncheckedCreateNestedManyWithoutMerchantInput = {
    create?: XOR<trackingCreateWithoutMerchantInput, trackingUncheckedCreateWithoutMerchantInput> | trackingCreateWithoutMerchantInput[] | trackingUncheckedCreateWithoutMerchantInput[]
    connectOrCreate?: trackingCreateOrConnectWithoutMerchantInput | trackingCreateOrConnectWithoutMerchantInput[]
    createMany?: trackingCreateManyMerchantInputEnvelope
    connect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
  }

  export type tracking_historyUncheckedCreateNestedManyWithoutMerchantInput = {
    create?: XOR<tracking_historyCreateWithoutMerchantInput, tracking_historyUncheckedCreateWithoutMerchantInput> | tracking_historyCreateWithoutMerchantInput[] | tracking_historyUncheckedCreateWithoutMerchantInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutMerchantInput | tracking_historyCreateOrConnectWithoutMerchantInput[]
    createMany?: tracking_historyCreateManyMerchantInputEnvelope
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
  }

  export type franchiseUpdateOneWithoutMerchantNestedInput = {
    create?: XOR<franchiseCreateWithoutMerchantInput, franchiseUncheckedCreateWithoutMerchantInput>
    connectOrCreate?: franchiseCreateOrConnectWithoutMerchantInput
    upsert?: franchiseUpsertWithoutMerchantInput
    disconnect?: franchiseWhereInput | boolean
    delete?: franchiseWhereInput | boolean
    connect?: franchiseWhereUniqueInput
    update?: XOR<XOR<franchiseUpdateToOneWithWhereWithoutMerchantInput, franchiseUpdateWithoutMerchantInput>, franchiseUncheckedUpdateWithoutMerchantInput>
  }

  export type trackingUpdateManyWithoutMerchantNestedInput = {
    create?: XOR<trackingCreateWithoutMerchantInput, trackingUncheckedCreateWithoutMerchantInput> | trackingCreateWithoutMerchantInput[] | trackingUncheckedCreateWithoutMerchantInput[]
    connectOrCreate?: trackingCreateOrConnectWithoutMerchantInput | trackingCreateOrConnectWithoutMerchantInput[]
    upsert?: trackingUpsertWithWhereUniqueWithoutMerchantInput | trackingUpsertWithWhereUniqueWithoutMerchantInput[]
    createMany?: trackingCreateManyMerchantInputEnvelope
    set?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    disconnect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    delete?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    connect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    update?: trackingUpdateWithWhereUniqueWithoutMerchantInput | trackingUpdateWithWhereUniqueWithoutMerchantInput[]
    updateMany?: trackingUpdateManyWithWhereWithoutMerchantInput | trackingUpdateManyWithWhereWithoutMerchantInput[]
    deleteMany?: trackingScalarWhereInput | trackingScalarWhereInput[]
  }

  export type tracking_historyUpdateManyWithoutMerchantNestedInput = {
    create?: XOR<tracking_historyCreateWithoutMerchantInput, tracking_historyUncheckedCreateWithoutMerchantInput> | tracking_historyCreateWithoutMerchantInput[] | tracking_historyUncheckedCreateWithoutMerchantInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutMerchantInput | tracking_historyCreateOrConnectWithoutMerchantInput[]
    upsert?: tracking_historyUpsertWithWhereUniqueWithoutMerchantInput | tracking_historyUpsertWithWhereUniqueWithoutMerchantInput[]
    createMany?: tracking_historyCreateManyMerchantInputEnvelope
    set?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    disconnect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    delete?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    update?: tracking_historyUpdateWithWhereUniqueWithoutMerchantInput | tracking_historyUpdateWithWhereUniqueWithoutMerchantInput[]
    updateMany?: tracking_historyUpdateManyWithWhereWithoutMerchantInput | tracking_historyUpdateManyWithWhereWithoutMerchantInput[]
    deleteMany?: tracking_historyScalarWhereInput | tracking_historyScalarWhereInput[]
  }

  export type trackingUncheckedUpdateManyWithoutMerchantNestedInput = {
    create?: XOR<trackingCreateWithoutMerchantInput, trackingUncheckedCreateWithoutMerchantInput> | trackingCreateWithoutMerchantInput[] | trackingUncheckedCreateWithoutMerchantInput[]
    connectOrCreate?: trackingCreateOrConnectWithoutMerchantInput | trackingCreateOrConnectWithoutMerchantInput[]
    upsert?: trackingUpsertWithWhereUniqueWithoutMerchantInput | trackingUpsertWithWhereUniqueWithoutMerchantInput[]
    createMany?: trackingCreateManyMerchantInputEnvelope
    set?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    disconnect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    delete?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    connect?: trackingWhereUniqueInput | trackingWhereUniqueInput[]
    update?: trackingUpdateWithWhereUniqueWithoutMerchantInput | trackingUpdateWithWhereUniqueWithoutMerchantInput[]
    updateMany?: trackingUpdateManyWithWhereWithoutMerchantInput | trackingUpdateManyWithWhereWithoutMerchantInput[]
    deleteMany?: trackingScalarWhereInput | trackingScalarWhereInput[]
  }

  export type tracking_historyUncheckedUpdateManyWithoutMerchantNestedInput = {
    create?: XOR<tracking_historyCreateWithoutMerchantInput, tracking_historyUncheckedCreateWithoutMerchantInput> | tracking_historyCreateWithoutMerchantInput[] | tracking_historyUncheckedCreateWithoutMerchantInput[]
    connectOrCreate?: tracking_historyCreateOrConnectWithoutMerchantInput | tracking_historyCreateOrConnectWithoutMerchantInput[]
    upsert?: tracking_historyUpsertWithWhereUniqueWithoutMerchantInput | tracking_historyUpsertWithWhereUniqueWithoutMerchantInput[]
    createMany?: tracking_historyCreateManyMerchantInputEnvelope
    set?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    disconnect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    delete?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    connect?: tracking_historyWhereUniqueInput | tracking_historyWhereUniqueInput[]
    update?: tracking_historyUpdateWithWhereUniqueWithoutMerchantInput | tracking_historyUpdateWithWhereUniqueWithoutMerchantInput[]
    updateMany?: tracking_historyUpdateManyWithWhereWithoutMerchantInput | tracking_historyUpdateManyWithWhereWithoutMerchantInput[]
    deleteMany?: tracking_historyScalarWhereInput | tracking_historyScalarWhereInput[]
  }

  export type lectureCreateNestedManyWithoutTeacherInput = {
    create?: XOR<lectureCreateWithoutTeacherInput, lectureUncheckedCreateWithoutTeacherInput> | lectureCreateWithoutTeacherInput[] | lectureUncheckedCreateWithoutTeacherInput[]
    connectOrCreate?: lectureCreateOrConnectWithoutTeacherInput | lectureCreateOrConnectWithoutTeacherInput[]
    createMany?: lectureCreateManyTeacherInputEnvelope
    connect?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
  }

  export type franchiseCreateNestedOneWithoutTeacherInput = {
    create?: XOR<franchiseCreateWithoutTeacherInput, franchiseUncheckedCreateWithoutTeacherInput>
    connectOrCreate?: franchiseCreateOrConnectWithoutTeacherInput
    connect?: franchiseWhereUniqueInput
  }

  export type lectureUncheckedCreateNestedManyWithoutTeacherInput = {
    create?: XOR<lectureCreateWithoutTeacherInput, lectureUncheckedCreateWithoutTeacherInput> | lectureCreateWithoutTeacherInput[] | lectureUncheckedCreateWithoutTeacherInput[]
    connectOrCreate?: lectureCreateOrConnectWithoutTeacherInput | lectureCreateOrConnectWithoutTeacherInput[]
    createMany?: lectureCreateManyTeacherInputEnvelope
    connect?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
  }

  export type lectureUpdateManyWithoutTeacherNestedInput = {
    create?: XOR<lectureCreateWithoutTeacherInput, lectureUncheckedCreateWithoutTeacherInput> | lectureCreateWithoutTeacherInput[] | lectureUncheckedCreateWithoutTeacherInput[]
    connectOrCreate?: lectureCreateOrConnectWithoutTeacherInput | lectureCreateOrConnectWithoutTeacherInput[]
    upsert?: lectureUpsertWithWhereUniqueWithoutTeacherInput | lectureUpsertWithWhereUniqueWithoutTeacherInput[]
    createMany?: lectureCreateManyTeacherInputEnvelope
    set?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
    disconnect?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
    delete?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
    connect?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
    update?: lectureUpdateWithWhereUniqueWithoutTeacherInput | lectureUpdateWithWhereUniqueWithoutTeacherInput[]
    updateMany?: lectureUpdateManyWithWhereWithoutTeacherInput | lectureUpdateManyWithWhereWithoutTeacherInput[]
    deleteMany?: lectureScalarWhereInput | lectureScalarWhereInput[]
  }

  export type franchiseUpdateOneWithoutTeacherNestedInput = {
    create?: XOR<franchiseCreateWithoutTeacherInput, franchiseUncheckedCreateWithoutTeacherInput>
    connectOrCreate?: franchiseCreateOrConnectWithoutTeacherInput
    upsert?: franchiseUpsertWithoutTeacherInput
    disconnect?: franchiseWhereInput | boolean
    delete?: franchiseWhereInput | boolean
    connect?: franchiseWhereUniqueInput
    update?: XOR<XOR<franchiseUpdateToOneWithWhereWithoutTeacherInput, franchiseUpdateWithoutTeacherInput>, franchiseUncheckedUpdateWithoutTeacherInput>
  }

  export type lectureUncheckedUpdateManyWithoutTeacherNestedInput = {
    create?: XOR<lectureCreateWithoutTeacherInput, lectureUncheckedCreateWithoutTeacherInput> | lectureCreateWithoutTeacherInput[] | lectureUncheckedCreateWithoutTeacherInput[]
    connectOrCreate?: lectureCreateOrConnectWithoutTeacherInput | lectureCreateOrConnectWithoutTeacherInput[]
    upsert?: lectureUpsertWithWhereUniqueWithoutTeacherInput | lectureUpsertWithWhereUniqueWithoutTeacherInput[]
    createMany?: lectureCreateManyTeacherInputEnvelope
    set?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
    disconnect?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
    delete?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
    connect?: lectureWhereUniqueInput | lectureWhereUniqueInput[]
    update?: lectureUpdateWithWhereUniqueWithoutTeacherInput | lectureUpdateWithWhereUniqueWithoutTeacherInput[]
    updateMany?: lectureUpdateManyWithWhereWithoutTeacherInput | lectureUpdateManyWithWhereWithoutTeacherInput[]
    deleteMany?: lectureScalarWhereInput | lectureScalarWhereInput[]
  }

  export type franchiseCreateNestedOneWithoutTrackingInput = {
    create?: XOR<franchiseCreateWithoutTrackingInput, franchiseUncheckedCreateWithoutTrackingInput>
    connectOrCreate?: franchiseCreateOrConnectWithoutTrackingInput
    connect?: franchiseWhereUniqueInput
  }

  export type lectureCreateNestedOneWithoutTrackingInput = {
    create?: XOR<lectureCreateWithoutTrackingInput, lectureUncheckedCreateWithoutTrackingInput>
    connectOrCreate?: lectureCreateOrConnectWithoutTrackingInput
    connect?: lectureWhereUniqueInput
  }

  export type mediumCreateNestedOneWithoutTrackingInput = {
    create?: XOR<mediumCreateWithoutTrackingInput, mediumUncheckedCreateWithoutTrackingInput>
    connectOrCreate?: mediumCreateOrConnectWithoutTrackingInput
    connect?: mediumWhereUniqueInput
  }

  export type merchantCreateNestedOneWithoutTrackingInput = {
    create?: XOR<merchantCreateWithoutTrackingInput, merchantUncheckedCreateWithoutTrackingInput>
    connectOrCreate?: merchantCreateOrConnectWithoutTrackingInput
    connect?: merchantWhereUniqueInput
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type franchiseUpdateOneWithoutTrackingNestedInput = {
    create?: XOR<franchiseCreateWithoutTrackingInput, franchiseUncheckedCreateWithoutTrackingInput>
    connectOrCreate?: franchiseCreateOrConnectWithoutTrackingInput
    upsert?: franchiseUpsertWithoutTrackingInput
    disconnect?: franchiseWhereInput | boolean
    delete?: franchiseWhereInput | boolean
    connect?: franchiseWhereUniqueInput
    update?: XOR<XOR<franchiseUpdateToOneWithWhereWithoutTrackingInput, franchiseUpdateWithoutTrackingInput>, franchiseUncheckedUpdateWithoutTrackingInput>
  }

  export type lectureUpdateOneRequiredWithoutTrackingNestedInput = {
    create?: XOR<lectureCreateWithoutTrackingInput, lectureUncheckedCreateWithoutTrackingInput>
    connectOrCreate?: lectureCreateOrConnectWithoutTrackingInput
    upsert?: lectureUpsertWithoutTrackingInput
    connect?: lectureWhereUniqueInput
    update?: XOR<XOR<lectureUpdateToOneWithWhereWithoutTrackingInput, lectureUpdateWithoutTrackingInput>, lectureUncheckedUpdateWithoutTrackingInput>
  }

  export type mediumUpdateOneRequiredWithoutTrackingNestedInput = {
    create?: XOR<mediumCreateWithoutTrackingInput, mediumUncheckedCreateWithoutTrackingInput>
    connectOrCreate?: mediumCreateOrConnectWithoutTrackingInput
    upsert?: mediumUpsertWithoutTrackingInput
    connect?: mediumWhereUniqueInput
    update?: XOR<XOR<mediumUpdateToOneWithWhereWithoutTrackingInput, mediumUpdateWithoutTrackingInput>, mediumUncheckedUpdateWithoutTrackingInput>
  }

  export type merchantUpdateOneRequiredWithoutTrackingNestedInput = {
    create?: XOR<merchantCreateWithoutTrackingInput, merchantUncheckedCreateWithoutTrackingInput>
    connectOrCreate?: merchantCreateOrConnectWithoutTrackingInput
    upsert?: merchantUpsertWithoutTrackingInput
    connect?: merchantWhereUniqueInput
    update?: XOR<XOR<merchantUpdateToOneWithWhereWithoutTrackingInput, merchantUpdateWithoutTrackingInput>, merchantUncheckedUpdateWithoutTrackingInput>
  }

  export type franchiseCreateNestedOneWithoutTracking_historyInput = {
    create?: XOR<franchiseCreateWithoutTracking_historyInput, franchiseUncheckedCreateWithoutTracking_historyInput>
    connectOrCreate?: franchiseCreateOrConnectWithoutTracking_historyInput
    connect?: franchiseWhereUniqueInput
  }

  export type memberCreateNestedOneWithoutTracking_historyInput = {
    create?: XOR<memberCreateWithoutTracking_historyInput, memberUncheckedCreateWithoutTracking_historyInput>
    connectOrCreate?: memberCreateOrConnectWithoutTracking_historyInput
    connect?: memberWhereUniqueInput
  }

  export type mediumCreateNestedOneWithoutTracking_historyInput = {
    create?: XOR<mediumCreateWithoutTracking_historyInput, mediumUncheckedCreateWithoutTracking_historyInput>
    connectOrCreate?: mediumCreateOrConnectWithoutTracking_historyInput
    connect?: mediumWhereUniqueInput
  }

  export type merchantCreateNestedOneWithoutTracking_historyInput = {
    create?: XOR<merchantCreateWithoutTracking_historyInput, merchantUncheckedCreateWithoutTracking_historyInput>
    connectOrCreate?: merchantCreateOrConnectWithoutTracking_historyInput
    connect?: merchantWhereUniqueInput
  }

  export type lectureCreateNestedOneWithoutTracking_historyInput = {
    create?: XOR<lectureCreateWithoutTracking_historyInput, lectureUncheckedCreateWithoutTracking_historyInput>
    connectOrCreate?: lectureCreateOrConnectWithoutTracking_historyInput
    connect?: lectureWhereUniqueInput
  }

  export type franchiseUpdateOneWithoutTracking_historyNestedInput = {
    create?: XOR<franchiseCreateWithoutTracking_historyInput, franchiseUncheckedCreateWithoutTracking_historyInput>
    connectOrCreate?: franchiseCreateOrConnectWithoutTracking_historyInput
    upsert?: franchiseUpsertWithoutTracking_historyInput
    disconnect?: franchiseWhereInput | boolean
    delete?: franchiseWhereInput | boolean
    connect?: franchiseWhereUniqueInput
    update?: XOR<XOR<franchiseUpdateToOneWithWhereWithoutTracking_historyInput, franchiseUpdateWithoutTracking_historyInput>, franchiseUncheckedUpdateWithoutTracking_historyInput>
  }

  export type memberUpdateOneRequiredWithoutTracking_historyNestedInput = {
    create?: XOR<memberCreateWithoutTracking_historyInput, memberUncheckedCreateWithoutTracking_historyInput>
    connectOrCreate?: memberCreateOrConnectWithoutTracking_historyInput
    upsert?: memberUpsertWithoutTracking_historyInput
    connect?: memberWhereUniqueInput
    update?: XOR<XOR<memberUpdateToOneWithWhereWithoutTracking_historyInput, memberUpdateWithoutTracking_historyInput>, memberUncheckedUpdateWithoutTracking_historyInput>
  }

  export type mediumUpdateOneWithoutTracking_historyNestedInput = {
    create?: XOR<mediumCreateWithoutTracking_historyInput, mediumUncheckedCreateWithoutTracking_historyInput>
    connectOrCreate?: mediumCreateOrConnectWithoutTracking_historyInput
    upsert?: mediumUpsertWithoutTracking_historyInput
    disconnect?: mediumWhereInput | boolean
    delete?: mediumWhereInput | boolean
    connect?: mediumWhereUniqueInput
    update?: XOR<XOR<mediumUpdateToOneWithWhereWithoutTracking_historyInput, mediumUpdateWithoutTracking_historyInput>, mediumUncheckedUpdateWithoutTracking_historyInput>
  }

  export type merchantUpdateOneWithoutTracking_historyNestedInput = {
    create?: XOR<merchantCreateWithoutTracking_historyInput, merchantUncheckedCreateWithoutTracking_historyInput>
    connectOrCreate?: merchantCreateOrConnectWithoutTracking_historyInput
    upsert?: merchantUpsertWithoutTracking_historyInput
    disconnect?: merchantWhereInput | boolean
    delete?: merchantWhereInput | boolean
    connect?: merchantWhereUniqueInput
    update?: XOR<XOR<merchantUpdateToOneWithWhereWithoutTracking_historyInput, merchantUpdateWithoutTracking_historyInput>, merchantUncheckedUpdateWithoutTracking_historyInput>
  }

  export type lectureUpdateOneRequiredWithoutTracking_historyNestedInput = {
    create?: XOR<lectureCreateWithoutTracking_historyInput, lectureUncheckedCreateWithoutTracking_historyInput>
    connectOrCreate?: lectureCreateOrConnectWithoutTracking_historyInput
    upsert?: lectureUpsertWithoutTracking_historyInput
    connect?: lectureWhereUniqueInput
    update?: XOR<XOR<lectureUpdateToOneWithWhereWithoutTracking_historyInput, lectureUpdateWithoutTracking_historyInput>, lectureUncheckedUpdateWithoutTracking_historyInput>
  }

  export type franchiseCreateNestedManyWithoutUpload_fileInput = {
    create?: XOR<franchiseCreateWithoutUpload_fileInput, franchiseUncheckedCreateWithoutUpload_fileInput> | franchiseCreateWithoutUpload_fileInput[] | franchiseUncheckedCreateWithoutUpload_fileInput[]
    connectOrCreate?: franchiseCreateOrConnectWithoutUpload_fileInput | franchiseCreateOrConnectWithoutUpload_fileInput[]
    createMany?: franchiseCreateManyUpload_fileInputEnvelope
    connect?: franchiseWhereUniqueInput | franchiseWhereUniqueInput[]
  }

  export type franchiseUncheckedCreateNestedManyWithoutUpload_fileInput = {
    create?: XOR<franchiseCreateWithoutUpload_fileInput, franchiseUncheckedCreateWithoutUpload_fileInput> | franchiseCreateWithoutUpload_fileInput[] | franchiseUncheckedCreateWithoutUpload_fileInput[]
    connectOrCreate?: franchiseCreateOrConnectWithoutUpload_fileInput | franchiseCreateOrConnectWithoutUpload_fileInput[]
    createMany?: franchiseCreateManyUpload_fileInputEnvelope
    connect?: franchiseWhereUniqueInput | franchiseWhereUniqueInput[]
  }

  export type NullableBigIntFieldUpdateOperationsInput = {
    set?: bigint | number | null
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type franchiseUpdateManyWithoutUpload_fileNestedInput = {
    create?: XOR<franchiseCreateWithoutUpload_fileInput, franchiseUncheckedCreateWithoutUpload_fileInput> | franchiseCreateWithoutUpload_fileInput[] | franchiseUncheckedCreateWithoutUpload_fileInput[]
    connectOrCreate?: franchiseCreateOrConnectWithoutUpload_fileInput | franchiseCreateOrConnectWithoutUpload_fileInput[]
    upsert?: franchiseUpsertWithWhereUniqueWithoutUpload_fileInput | franchiseUpsertWithWhereUniqueWithoutUpload_fileInput[]
    createMany?: franchiseCreateManyUpload_fileInputEnvelope
    set?: franchiseWhereUniqueInput | franchiseWhereUniqueInput[]
    disconnect?: franchiseWhereUniqueInput | franchiseWhereUniqueInput[]
    delete?: franchiseWhereUniqueInput | franchiseWhereUniqueInput[]
    connect?: franchiseWhereUniqueInput | franchiseWhereUniqueInput[]
    update?: franchiseUpdateWithWhereUniqueWithoutUpload_fileInput | franchiseUpdateWithWhereUniqueWithoutUpload_fileInput[]
    updateMany?: franchiseUpdateManyWithWhereWithoutUpload_fileInput | franchiseUpdateManyWithWhereWithoutUpload_fileInput[]
    deleteMany?: franchiseScalarWhereInput | franchiseScalarWhereInput[]
  }

  export type franchiseUncheckedUpdateManyWithoutUpload_fileNestedInput = {
    create?: XOR<franchiseCreateWithoutUpload_fileInput, franchiseUncheckedCreateWithoutUpload_fileInput> | franchiseCreateWithoutUpload_fileInput[] | franchiseUncheckedCreateWithoutUpload_fileInput[]
    connectOrCreate?: franchiseCreateOrConnectWithoutUpload_fileInput | franchiseCreateOrConnectWithoutUpload_fileInput[]
    upsert?: franchiseUpsertWithWhereUniqueWithoutUpload_fileInput | franchiseUpsertWithWhereUniqueWithoutUpload_fileInput[]
    createMany?: franchiseCreateManyUpload_fileInputEnvelope
    set?: franchiseWhereUniqueInput | franchiseWhereUniqueInput[]
    disconnect?: franchiseWhereUniqueInput | franchiseWhereUniqueInput[]
    delete?: franchiseWhereUniqueInput | franchiseWhereUniqueInput[]
    connect?: franchiseWhereUniqueInput | franchiseWhereUniqueInput[]
    update?: franchiseUpdateWithWhereUniqueWithoutUpload_fileInput | franchiseUpdateWithWhereUniqueWithoutUpload_fileInput[]
    updateMany?: franchiseUpdateManyWithWhereWithoutUpload_fileInput | franchiseUpdateManyWithWhereWithoutUpload_fileInput[]
    deleteMany?: franchiseScalarWhereInput | franchiseScalarWhereInput[]
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedEnumcustomer_resource_permission_resource_typeFilter<$PrismaModel = never> = {
    equals?: $Enums.customer_resource_permission_resource_type | Enumcustomer_resource_permission_resource_typeFieldRefInput<$PrismaModel>
    in?: $Enums.customer_resource_permission_resource_type[]
    notIn?: $Enums.customer_resource_permission_resource_type[]
    not?: NestedEnumcustomer_resource_permission_resource_typeFilter<$PrismaModel> | $Enums.customer_resource_permission_resource_type
  }

  export type NestedEnumcustomer_resource_permission_resource_typeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.customer_resource_permission_resource_type | Enumcustomer_resource_permission_resource_typeFieldRefInput<$PrismaModel>
    in?: $Enums.customer_resource_permission_resource_type[]
    notIn?: $Enums.customer_resource_permission_resource_type[]
    not?: NestedEnumcustomer_resource_permission_resource_typeWithAggregatesFilter<$PrismaModel> | $Enums.customer_resource_permission_resource_type
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumcustomer_resource_permission_resource_typeFilter<$PrismaModel>
    _max?: NestedEnumcustomer_resource_permission_resource_typeFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[]
    notIn?: bigint[] | number[]
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[]
    notIn?: bigint[] | number[]
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type NestedBigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type franchiseCreateWithoutCustomerInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    upload_file?: upload_fileCreateNestedOneWithoutFranchiseInput
    lecture?: lectureCreateNestedManyWithoutFranchiseInput
    medium?: mediumCreateNestedManyWithoutFranchiseInput
    member?: memberCreateNestedManyWithoutFranchiseInput
    merchant?: merchantCreateNestedManyWithoutFranchiseInput
    teacher?: teacherCreateNestedManyWithoutFranchiseInput
    tracking?: trackingCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseUncheckedCreateWithoutCustomerInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    logo_img?: string | null
    lecture?: lectureUncheckedCreateNestedManyWithoutFranchiseInput
    medium?: mediumUncheckedCreateNestedManyWithoutFranchiseInput
    member?: memberUncheckedCreateNestedManyWithoutFranchiseInput
    merchant?: merchantUncheckedCreateNestedManyWithoutFranchiseInput
    teacher?: teacherUncheckedCreateNestedManyWithoutFranchiseInput
    tracking?: trackingUncheckedCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseCreateOrConnectWithoutCustomerInput = {
    where: franchiseWhereUniqueInput
    create: XOR<franchiseCreateWithoutCustomerInput, franchiseUncheckedCreateWithoutCustomerInput>
  }

  export type customer_permissionCreateWithoutCustomerInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    customer_resource_permission?: customer_resource_permissionCreateNestedManyWithoutCustomer_permissionInput
  }

  export type customer_permissionUncheckedCreateWithoutCustomerInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    customer_resource_permission?: customer_resource_permissionUncheckedCreateNestedManyWithoutCustomer_permissionInput
  }

  export type customer_permissionCreateOrConnectWithoutCustomerInput = {
    where: customer_permissionWhereUniqueInput
    create: XOR<customer_permissionCreateWithoutCustomerInput, customer_permissionUncheckedCreateWithoutCustomerInput>
  }

  export type customer_permissionCreateManyCustomerInputEnvelope = {
    data: customer_permissionCreateManyCustomerInput | customer_permissionCreateManyCustomerInput[]
    skipDuplicates?: boolean
  }

  export type franchiseUpsertWithoutCustomerInput = {
    update: XOR<franchiseUpdateWithoutCustomerInput, franchiseUncheckedUpdateWithoutCustomerInput>
    create: XOR<franchiseCreateWithoutCustomerInput, franchiseUncheckedCreateWithoutCustomerInput>
    where?: franchiseWhereInput
  }

  export type franchiseUpdateToOneWithWhereWithoutCustomerInput = {
    where?: franchiseWhereInput
    data: XOR<franchiseUpdateWithoutCustomerInput, franchiseUncheckedUpdateWithoutCustomerInput>
  }

  export type franchiseUpdateWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    upload_file?: upload_fileUpdateOneWithoutFranchiseNestedInput
    lecture?: lectureUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUpdateManyWithoutFranchiseNestedInput
    member?: memberUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutFranchiseNestedInput
  }

  export type franchiseUncheckedUpdateWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    logo_img?: NullableStringFieldUpdateOperationsInput | string | null
    lecture?: lectureUncheckedUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUncheckedUpdateManyWithoutFranchiseNestedInput
    member?: memberUncheckedUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUncheckedUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type customer_permissionUpsertWithWhereUniqueWithoutCustomerInput = {
    where: customer_permissionWhereUniqueInput
    update: XOR<customer_permissionUpdateWithoutCustomerInput, customer_permissionUncheckedUpdateWithoutCustomerInput>
    create: XOR<customer_permissionCreateWithoutCustomerInput, customer_permissionUncheckedCreateWithoutCustomerInput>
  }

  export type customer_permissionUpdateWithWhereUniqueWithoutCustomerInput = {
    where: customer_permissionWhereUniqueInput
    data: XOR<customer_permissionUpdateWithoutCustomerInput, customer_permissionUncheckedUpdateWithoutCustomerInput>
  }

  export type customer_permissionUpdateManyWithWhereWithoutCustomerInput = {
    where: customer_permissionScalarWhereInput
    data: XOR<customer_permissionUpdateManyMutationInput, customer_permissionUncheckedUpdateManyWithoutCustomerInput>
  }

  export type customer_permissionScalarWhereInput = {
    AND?: customer_permissionScalarWhereInput | customer_permissionScalarWhereInput[]
    OR?: customer_permissionScalarWhereInput[]
    NOT?: customer_permissionScalarWhereInput | customer_permissionScalarWhereInput[]
    id?: StringFilter<"customer_permission"> | string
    created_at?: DateTimeFilter<"customer_permission"> | Date | string
    created_by?: StringFilter<"customer_permission"> | string
    updated_at?: DateTimeNullableFilter<"customer_permission"> | Date | string | null
    updated_by?: StringNullableFilter<"customer_permission"> | string | null
    customer_id?: StringNullableFilter<"customer_permission"> | string | null
  }

  export type customerCreateWithoutCustomer_permissionInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    login_id: string
    login_pw?: string | null
    name?: string | null
    role?: string | null
    tel_no?: string | null
    franchise?: franchiseCreateNestedOneWithoutCustomerInput
  }

  export type customerUncheckedCreateWithoutCustomer_permissionInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    login_id: string
    login_pw?: string | null
    name?: string | null
    role?: string | null
    tel_no?: string | null
    franchise_id?: string | null
  }

  export type customerCreateOrConnectWithoutCustomer_permissionInput = {
    where: customerWhereUniqueInput
    create: XOR<customerCreateWithoutCustomer_permissionInput, customerUncheckedCreateWithoutCustomer_permissionInput>
  }

  export type customer_resource_permissionCreateWithoutCustomer_permissionInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    resource_id: string
    resource_type: $Enums.customer_resource_permission_resource_type
  }

  export type customer_resource_permissionUncheckedCreateWithoutCustomer_permissionInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    resource_id: string
    resource_type: $Enums.customer_resource_permission_resource_type
  }

  export type customer_resource_permissionCreateOrConnectWithoutCustomer_permissionInput = {
    where: customer_resource_permissionWhereUniqueInput
    create: XOR<customer_resource_permissionCreateWithoutCustomer_permissionInput, customer_resource_permissionUncheckedCreateWithoutCustomer_permissionInput>
  }

  export type customer_resource_permissionCreateManyCustomer_permissionInputEnvelope = {
    data: customer_resource_permissionCreateManyCustomer_permissionInput | customer_resource_permissionCreateManyCustomer_permissionInput[]
    skipDuplicates?: boolean
  }

  export type customerUpsertWithoutCustomer_permissionInput = {
    update: XOR<customerUpdateWithoutCustomer_permissionInput, customerUncheckedUpdateWithoutCustomer_permissionInput>
    create: XOR<customerCreateWithoutCustomer_permissionInput, customerUncheckedCreateWithoutCustomer_permissionInput>
    where?: customerWhereInput
  }

  export type customerUpdateToOneWithWhereWithoutCustomer_permissionInput = {
    where?: customerWhereInput
    data: XOR<customerUpdateWithoutCustomer_permissionInput, customerUncheckedUpdateWithoutCustomer_permissionInput>
  }

  export type customerUpdateWithoutCustomer_permissionInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    login_id?: StringFieldUpdateOperationsInput | string
    login_pw?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    tel_no?: NullableStringFieldUpdateOperationsInput | string | null
    franchise?: franchiseUpdateOneWithoutCustomerNestedInput
  }

  export type customerUncheckedUpdateWithoutCustomer_permissionInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    login_id?: StringFieldUpdateOperationsInput | string
    login_pw?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    tel_no?: NullableStringFieldUpdateOperationsInput | string | null
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type customer_resource_permissionUpsertWithWhereUniqueWithoutCustomer_permissionInput = {
    where: customer_resource_permissionWhereUniqueInput
    update: XOR<customer_resource_permissionUpdateWithoutCustomer_permissionInput, customer_resource_permissionUncheckedUpdateWithoutCustomer_permissionInput>
    create: XOR<customer_resource_permissionCreateWithoutCustomer_permissionInput, customer_resource_permissionUncheckedCreateWithoutCustomer_permissionInput>
  }

  export type customer_resource_permissionUpdateWithWhereUniqueWithoutCustomer_permissionInput = {
    where: customer_resource_permissionWhereUniqueInput
    data: XOR<customer_resource_permissionUpdateWithoutCustomer_permissionInput, customer_resource_permissionUncheckedUpdateWithoutCustomer_permissionInput>
  }

  export type customer_resource_permissionUpdateManyWithWhereWithoutCustomer_permissionInput = {
    where: customer_resource_permissionScalarWhereInput
    data: XOR<customer_resource_permissionUpdateManyMutationInput, customer_resource_permissionUncheckedUpdateManyWithoutCustomer_permissionInput>
  }

  export type customer_resource_permissionScalarWhereInput = {
    AND?: customer_resource_permissionScalarWhereInput | customer_resource_permissionScalarWhereInput[]
    OR?: customer_resource_permissionScalarWhereInput[]
    NOT?: customer_resource_permissionScalarWhereInput | customer_resource_permissionScalarWhereInput[]
    id?: StringFilter<"customer_resource_permission"> | string
    created_at?: DateTimeFilter<"customer_resource_permission"> | Date | string
    created_by?: StringFilter<"customer_resource_permission"> | string
    updated_at?: DateTimeNullableFilter<"customer_resource_permission"> | Date | string | null
    updated_by?: StringNullableFilter<"customer_resource_permission"> | string | null
    resource_id?: StringFilter<"customer_resource_permission"> | string
    resource_type?: Enumcustomer_resource_permission_resource_typeFilter<"customer_resource_permission"> | $Enums.customer_resource_permission_resource_type
    customer_permission_id?: StringFilter<"customer_resource_permission"> | string
  }

  export type customer_permissionCreateWithoutCustomer_resource_permissionInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    customer?: customerCreateNestedOneWithoutCustomer_permissionInput
  }

  export type customer_permissionUncheckedCreateWithoutCustomer_resource_permissionInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    customer_id?: string | null
  }

  export type customer_permissionCreateOrConnectWithoutCustomer_resource_permissionInput = {
    where: customer_permissionWhereUniqueInput
    create: XOR<customer_permissionCreateWithoutCustomer_resource_permissionInput, customer_permissionUncheckedCreateWithoutCustomer_resource_permissionInput>
  }

  export type customer_permissionUpsertWithoutCustomer_resource_permissionInput = {
    update: XOR<customer_permissionUpdateWithoutCustomer_resource_permissionInput, customer_permissionUncheckedUpdateWithoutCustomer_resource_permissionInput>
    create: XOR<customer_permissionCreateWithoutCustomer_resource_permissionInput, customer_permissionUncheckedCreateWithoutCustomer_resource_permissionInput>
    where?: customer_permissionWhereInput
  }

  export type customer_permissionUpdateToOneWithWhereWithoutCustomer_resource_permissionInput = {
    where?: customer_permissionWhereInput
    data: XOR<customer_permissionUpdateWithoutCustomer_resource_permissionInput, customer_permissionUncheckedUpdateWithoutCustomer_resource_permissionInput>
  }

  export type customer_permissionUpdateWithoutCustomer_resource_permissionInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUpdateOneWithoutCustomer_permissionNestedInput
  }

  export type customer_permissionUncheckedUpdateWithoutCustomer_resource_permissionInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    customer_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type customerCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    login_id: string
    login_pw?: string | null
    name?: string | null
    role?: string | null
    tel_no?: string | null
    customer_permission?: customer_permissionCreateNestedManyWithoutCustomerInput
  }

  export type customerUncheckedCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    login_id: string
    login_pw?: string | null
    name?: string | null
    role?: string | null
    tel_no?: string | null
    customer_permission?: customer_permissionUncheckedCreateNestedManyWithoutCustomerInput
  }

  export type customerCreateOrConnectWithoutFranchiseInput = {
    where: customerWhereUniqueInput
    create: XOR<customerCreateWithoutFranchiseInput, customerUncheckedCreateWithoutFranchiseInput>
  }

  export type customerCreateManyFranchiseInputEnvelope = {
    data: customerCreateManyFranchiseInput | customerCreateManyFranchiseInput[]
    skipDuplicates?: boolean
  }

  export type upload_fileCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    file_path?: string | null
    file_size?: bigint | number | null
    file_type?: string | null
    original_file_name?: string | null
    stored_file_name?: string | null
  }

  export type upload_fileUncheckedCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    file_path?: string | null
    file_size?: bigint | number | null
    file_type?: string | null
    original_file_name?: string | null
    stored_file_name?: string | null
  }

  export type upload_fileCreateOrConnectWithoutFranchiseInput = {
    where: upload_fileWhereUniqueInput
    create: XOR<upload_fileCreateWithoutFranchiseInput, upload_fileUncheckedCreateWithoutFranchiseInput>
  }

  export type lectureCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    is_paid: boolean
    landing_url?: string | null
    name: string
    teacher?: teacherCreateNestedOneWithoutLectureInput
    tracking?: trackingCreateNestedManyWithoutLectureInput
    tracking_history?: tracking_historyCreateNestedManyWithoutLectureInput
  }

  export type lectureUncheckedCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    is_paid: boolean
    landing_url?: string | null
    name: string
    teacher_id?: string | null
    tracking?: trackingUncheckedCreateNestedManyWithoutLectureInput
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutLectureInput
  }

  export type lectureCreateOrConnectWithoutFranchiseInput = {
    where: lectureWhereUniqueInput
    create: XOR<lectureCreateWithoutFranchiseInput, lectureUncheckedCreateWithoutFranchiseInput>
  }

  export type lectureCreateManyFranchiseInputEnvelope = {
    data: lectureCreateManyFranchiseInput | lectureCreateManyFranchiseInput[]
    skipDuplicates?: boolean
  }

  export type mediumCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    tracking?: trackingCreateNestedManyWithoutMediumInput
    tracking_history?: tracking_historyCreateNestedManyWithoutMediumInput
  }

  export type mediumUncheckedCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    tracking?: trackingUncheckedCreateNestedManyWithoutMediumInput
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutMediumInput
  }

  export type mediumCreateOrConnectWithoutFranchiseInput = {
    where: mediumWhereUniqueInput
    create: XOR<mediumCreateWithoutFranchiseInput, mediumUncheckedCreateWithoutFranchiseInput>
  }

  export type mediumCreateManyFranchiseInputEnvelope = {
    data: mediumCreateManyFranchiseInput | mediumCreateManyFranchiseInput[]
    skipDuplicates?: boolean
  }

  export type memberCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    billing_phone?: string | null
    first_name?: string | null
    tracking_history?: tracking_historyCreateNestedManyWithoutMemberInput
  }

  export type memberUncheckedCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    billing_phone?: string | null
    first_name?: string | null
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutMemberInput
  }

  export type memberCreateOrConnectWithoutFranchiseInput = {
    where: memberWhereUniqueInput
    create: XOR<memberCreateWithoutFranchiseInput, memberUncheckedCreateWithoutFranchiseInput>
  }

  export type memberCreateManyFranchiseInputEnvelope = {
    data: memberCreateManyFranchiseInput | memberCreateManyFranchiseInput[]
    skipDuplicates?: boolean
  }

  export type merchantCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    tracking?: trackingCreateNestedManyWithoutMerchantInput
    tracking_history?: tracking_historyCreateNestedManyWithoutMerchantInput
  }

  export type merchantUncheckedCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    tracking?: trackingUncheckedCreateNestedManyWithoutMerchantInput
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutMerchantInput
  }

  export type merchantCreateOrConnectWithoutFranchiseInput = {
    where: merchantWhereUniqueInput
    create: XOR<merchantCreateWithoutFranchiseInput, merchantUncheckedCreateWithoutFranchiseInput>
  }

  export type merchantCreateManyFranchiseInputEnvelope = {
    data: merchantCreateManyFranchiseInput | merchantCreateManyFranchiseInput[]
    skipDuplicates?: boolean
  }

  export type teacherCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    lecture?: lectureCreateNestedManyWithoutTeacherInput
  }

  export type teacherUncheckedCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    lecture?: lectureUncheckedCreateNestedManyWithoutTeacherInput
  }

  export type teacherCreateOrConnectWithoutFranchiseInput = {
    where: teacherWhereUniqueInput
    create: XOR<teacherCreateWithoutFranchiseInput, teacherUncheckedCreateWithoutFranchiseInput>
  }

  export type teacherCreateManyFranchiseInputEnvelope = {
    data: teacherCreateManyFranchiseInput | teacherCreateManyFranchiseInput[]
    skipDuplicates?: boolean
  }

  export type trackingCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    ad_cost: bigint | number
    parameter_name: string
    published_at?: Date | string | null
    lecture: lectureCreateNestedOneWithoutTrackingInput
    medium: mediumCreateNestedOneWithoutTrackingInput
    merchant: merchantCreateNestedOneWithoutTrackingInput
  }

  export type trackingUncheckedCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    ad_cost: bigint | number
    parameter_name: string
    lecture_id: string
    medium_id: string
    merchant_id: string
    published_at?: Date | string | null
  }

  export type trackingCreateOrConnectWithoutFranchiseInput = {
    where: trackingWhereUniqueInput
    create: XOR<trackingCreateWithoutFranchiseInput, trackingUncheckedCreateWithoutFranchiseInput>
  }

  export type trackingCreateManyFranchiseInputEnvelope = {
    data: trackingCreateManyFranchiseInput | trackingCreateManyFranchiseInput[]
    skipDuplicates?: boolean
  }

  export type tracking_historyCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    member: memberCreateNestedOneWithoutTracking_historyInput
    medium?: mediumCreateNestedOneWithoutTracking_historyInput
    merchant?: merchantCreateNestedOneWithoutTracking_historyInput
    lecture: lectureCreateNestedOneWithoutTracking_historyInput
  }

  export type tracking_historyUncheckedCreateWithoutFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    lecture_id: string
    medium_id?: string | null
    member_id: string
    merchant_id?: string | null
  }

  export type tracking_historyCreateOrConnectWithoutFranchiseInput = {
    where: tracking_historyWhereUniqueInput
    create: XOR<tracking_historyCreateWithoutFranchiseInput, tracking_historyUncheckedCreateWithoutFranchiseInput>
  }

  export type tracking_historyCreateManyFranchiseInputEnvelope = {
    data: tracking_historyCreateManyFranchiseInput | tracking_historyCreateManyFranchiseInput[]
    skipDuplicates?: boolean
  }

  export type customerUpsertWithWhereUniqueWithoutFranchiseInput = {
    where: customerWhereUniqueInput
    update: XOR<customerUpdateWithoutFranchiseInput, customerUncheckedUpdateWithoutFranchiseInput>
    create: XOR<customerCreateWithoutFranchiseInput, customerUncheckedCreateWithoutFranchiseInput>
  }

  export type customerUpdateWithWhereUniqueWithoutFranchiseInput = {
    where: customerWhereUniqueInput
    data: XOR<customerUpdateWithoutFranchiseInput, customerUncheckedUpdateWithoutFranchiseInput>
  }

  export type customerUpdateManyWithWhereWithoutFranchiseInput = {
    where: customerScalarWhereInput
    data: XOR<customerUpdateManyMutationInput, customerUncheckedUpdateManyWithoutFranchiseInput>
  }

  export type customerScalarWhereInput = {
    AND?: customerScalarWhereInput | customerScalarWhereInput[]
    OR?: customerScalarWhereInput[]
    NOT?: customerScalarWhereInput | customerScalarWhereInput[]
    id?: StringFilter<"customer"> | string
    created_at?: DateTimeFilter<"customer"> | Date | string
    created_by?: StringFilter<"customer"> | string
    updated_at?: DateTimeNullableFilter<"customer"> | Date | string | null
    updated_by?: StringNullableFilter<"customer"> | string | null
    login_id?: StringFilter<"customer"> | string
    login_pw?: StringNullableFilter<"customer"> | string | null
    name?: StringNullableFilter<"customer"> | string | null
    role?: StringNullableFilter<"customer"> | string | null
    tel_no?: StringNullableFilter<"customer"> | string | null
    franchise_id?: StringNullableFilter<"customer"> | string | null
  }

  export type upload_fileUpsertWithoutFranchiseInput = {
    update: XOR<upload_fileUpdateWithoutFranchiseInput, upload_fileUncheckedUpdateWithoutFranchiseInput>
    create: XOR<upload_fileCreateWithoutFranchiseInput, upload_fileUncheckedCreateWithoutFranchiseInput>
    where?: upload_fileWhereInput
  }

  export type upload_fileUpdateToOneWithWhereWithoutFranchiseInput = {
    where?: upload_fileWhereInput
    data: XOR<upload_fileUpdateWithoutFranchiseInput, upload_fileUncheckedUpdateWithoutFranchiseInput>
  }

  export type upload_fileUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    file_path?: NullableStringFieldUpdateOperationsInput | string | null
    file_size?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    file_type?: NullableStringFieldUpdateOperationsInput | string | null
    original_file_name?: NullableStringFieldUpdateOperationsInput | string | null
    stored_file_name?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type upload_fileUncheckedUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    file_path?: NullableStringFieldUpdateOperationsInput | string | null
    file_size?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    file_type?: NullableStringFieldUpdateOperationsInput | string | null
    original_file_name?: NullableStringFieldUpdateOperationsInput | string | null
    stored_file_name?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type lectureUpsertWithWhereUniqueWithoutFranchiseInput = {
    where: lectureWhereUniqueInput
    update: XOR<lectureUpdateWithoutFranchiseInput, lectureUncheckedUpdateWithoutFranchiseInput>
    create: XOR<lectureCreateWithoutFranchiseInput, lectureUncheckedCreateWithoutFranchiseInput>
  }

  export type lectureUpdateWithWhereUniqueWithoutFranchiseInput = {
    where: lectureWhereUniqueInput
    data: XOR<lectureUpdateWithoutFranchiseInput, lectureUncheckedUpdateWithoutFranchiseInput>
  }

  export type lectureUpdateManyWithWhereWithoutFranchiseInput = {
    where: lectureScalarWhereInput
    data: XOR<lectureUpdateManyMutationInput, lectureUncheckedUpdateManyWithoutFranchiseInput>
  }

  export type lectureScalarWhereInput = {
    AND?: lectureScalarWhereInput | lectureScalarWhereInput[]
    OR?: lectureScalarWhereInput[]
    NOT?: lectureScalarWhereInput | lectureScalarWhereInput[]
    id?: StringFilter<"lecture"> | string
    created_at?: DateTimeFilter<"lecture"> | Date | string
    created_by?: StringFilter<"lecture"> | string
    updated_at?: DateTimeNullableFilter<"lecture"> | Date | string | null
    updated_by?: StringNullableFilter<"lecture"> | string | null
    is_paid?: BoolFilter<"lecture"> | boolean
    landing_url?: StringNullableFilter<"lecture"> | string | null
    name?: StringFilter<"lecture"> | string
    franchise_id?: StringNullableFilter<"lecture"> | string | null
    teacher_id?: StringNullableFilter<"lecture"> | string | null
  }

  export type mediumUpsertWithWhereUniqueWithoutFranchiseInput = {
    where: mediumWhereUniqueInput
    update: XOR<mediumUpdateWithoutFranchiseInput, mediumUncheckedUpdateWithoutFranchiseInput>
    create: XOR<mediumCreateWithoutFranchiseInput, mediumUncheckedCreateWithoutFranchiseInput>
  }

  export type mediumUpdateWithWhereUniqueWithoutFranchiseInput = {
    where: mediumWhereUniqueInput
    data: XOR<mediumUpdateWithoutFranchiseInput, mediumUncheckedUpdateWithoutFranchiseInput>
  }

  export type mediumUpdateManyWithWhereWithoutFranchiseInput = {
    where: mediumScalarWhereInput
    data: XOR<mediumUpdateManyMutationInput, mediumUncheckedUpdateManyWithoutFranchiseInput>
  }

  export type mediumScalarWhereInput = {
    AND?: mediumScalarWhereInput | mediumScalarWhereInput[]
    OR?: mediumScalarWhereInput[]
    NOT?: mediumScalarWhereInput | mediumScalarWhereInput[]
    id?: StringFilter<"medium"> | string
    created_at?: DateTimeFilter<"medium"> | Date | string
    created_by?: StringFilter<"medium"> | string
    updated_at?: DateTimeNullableFilter<"medium"> | Date | string | null
    updated_by?: StringNullableFilter<"medium"> | string | null
    name?: StringFilter<"medium"> | string
    franchise_id?: StringNullableFilter<"medium"> | string | null
  }

  export type memberUpsertWithWhereUniqueWithoutFranchiseInput = {
    where: memberWhereUniqueInput
    update: XOR<memberUpdateWithoutFranchiseInput, memberUncheckedUpdateWithoutFranchiseInput>
    create: XOR<memberCreateWithoutFranchiseInput, memberUncheckedCreateWithoutFranchiseInput>
  }

  export type memberUpdateWithWhereUniqueWithoutFranchiseInput = {
    where: memberWhereUniqueInput
    data: XOR<memberUpdateWithoutFranchiseInput, memberUncheckedUpdateWithoutFranchiseInput>
  }

  export type memberUpdateManyWithWhereWithoutFranchiseInput = {
    where: memberScalarWhereInput
    data: XOR<memberUpdateManyMutationInput, memberUncheckedUpdateManyWithoutFranchiseInput>
  }

  export type memberScalarWhereInput = {
    AND?: memberScalarWhereInput | memberScalarWhereInput[]
    OR?: memberScalarWhereInput[]
    NOT?: memberScalarWhereInput | memberScalarWhereInput[]
    id?: StringFilter<"member"> | string
    created_at?: DateTimeFilter<"member"> | Date | string
    created_by?: StringFilter<"member"> | string
    updated_at?: DateTimeNullableFilter<"member"> | Date | string | null
    updated_by?: StringNullableFilter<"member"> | string | null
    billing_phone?: StringNullableFilter<"member"> | string | null
    first_name?: StringNullableFilter<"member"> | string | null
    franchise_id?: StringNullableFilter<"member"> | string | null
  }

  export type merchantUpsertWithWhereUniqueWithoutFranchiseInput = {
    where: merchantWhereUniqueInput
    update: XOR<merchantUpdateWithoutFranchiseInput, merchantUncheckedUpdateWithoutFranchiseInput>
    create: XOR<merchantCreateWithoutFranchiseInput, merchantUncheckedCreateWithoutFranchiseInput>
  }

  export type merchantUpdateWithWhereUniqueWithoutFranchiseInput = {
    where: merchantWhereUniqueInput
    data: XOR<merchantUpdateWithoutFranchiseInput, merchantUncheckedUpdateWithoutFranchiseInput>
  }

  export type merchantUpdateManyWithWhereWithoutFranchiseInput = {
    where: merchantScalarWhereInput
    data: XOR<merchantUpdateManyMutationInput, merchantUncheckedUpdateManyWithoutFranchiseInput>
  }

  export type merchantScalarWhereInput = {
    AND?: merchantScalarWhereInput | merchantScalarWhereInput[]
    OR?: merchantScalarWhereInput[]
    NOT?: merchantScalarWhereInput | merchantScalarWhereInput[]
    id?: StringFilter<"merchant"> | string
    created_at?: DateTimeFilter<"merchant"> | Date | string
    created_by?: StringFilter<"merchant"> | string
    updated_at?: DateTimeNullableFilter<"merchant"> | Date | string | null
    updated_by?: StringNullableFilter<"merchant"> | string | null
    name?: StringFilter<"merchant"> | string
    franchise_id?: StringNullableFilter<"merchant"> | string | null
  }

  export type teacherUpsertWithWhereUniqueWithoutFranchiseInput = {
    where: teacherWhereUniqueInput
    update: XOR<teacherUpdateWithoutFranchiseInput, teacherUncheckedUpdateWithoutFranchiseInput>
    create: XOR<teacherCreateWithoutFranchiseInput, teacherUncheckedCreateWithoutFranchiseInput>
  }

  export type teacherUpdateWithWhereUniqueWithoutFranchiseInput = {
    where: teacherWhereUniqueInput
    data: XOR<teacherUpdateWithoutFranchiseInput, teacherUncheckedUpdateWithoutFranchiseInput>
  }

  export type teacherUpdateManyWithWhereWithoutFranchiseInput = {
    where: teacherScalarWhereInput
    data: XOR<teacherUpdateManyMutationInput, teacherUncheckedUpdateManyWithoutFranchiseInput>
  }

  export type teacherScalarWhereInput = {
    AND?: teacherScalarWhereInput | teacherScalarWhereInput[]
    OR?: teacherScalarWhereInput[]
    NOT?: teacherScalarWhereInput | teacherScalarWhereInput[]
    id?: StringFilter<"teacher"> | string
    created_at?: DateTimeFilter<"teacher"> | Date | string
    created_by?: StringFilter<"teacher"> | string
    updated_at?: DateTimeNullableFilter<"teacher"> | Date | string | null
    updated_by?: StringNullableFilter<"teacher"> | string | null
    name?: StringFilter<"teacher"> | string
    franchise_id?: StringNullableFilter<"teacher"> | string | null
  }

  export type trackingUpsertWithWhereUniqueWithoutFranchiseInput = {
    where: trackingWhereUniqueInput
    update: XOR<trackingUpdateWithoutFranchiseInput, trackingUncheckedUpdateWithoutFranchiseInput>
    create: XOR<trackingCreateWithoutFranchiseInput, trackingUncheckedCreateWithoutFranchiseInput>
  }

  export type trackingUpdateWithWhereUniqueWithoutFranchiseInput = {
    where: trackingWhereUniqueInput
    data: XOR<trackingUpdateWithoutFranchiseInput, trackingUncheckedUpdateWithoutFranchiseInput>
  }

  export type trackingUpdateManyWithWhereWithoutFranchiseInput = {
    where: trackingScalarWhereInput
    data: XOR<trackingUpdateManyMutationInput, trackingUncheckedUpdateManyWithoutFranchiseInput>
  }

  export type trackingScalarWhereInput = {
    AND?: trackingScalarWhereInput | trackingScalarWhereInput[]
    OR?: trackingScalarWhereInput[]
    NOT?: trackingScalarWhereInput | trackingScalarWhereInput[]
    id?: StringFilter<"tracking"> | string
    created_at?: DateTimeFilter<"tracking"> | Date | string
    created_by?: StringFilter<"tracking"> | string
    updated_at?: DateTimeNullableFilter<"tracking"> | Date | string | null
    updated_by?: StringNullableFilter<"tracking"> | string | null
    ad_cost?: BigIntFilter<"tracking"> | bigint | number
    parameter_name?: StringFilter<"tracking"> | string
    franchise_id?: StringNullableFilter<"tracking"> | string | null
    lecture_id?: StringFilter<"tracking"> | string
    medium_id?: StringFilter<"tracking"> | string
    merchant_id?: StringFilter<"tracking"> | string
    published_at?: DateTimeNullableFilter<"tracking"> | Date | string | null
  }

  export type tracking_historyUpsertWithWhereUniqueWithoutFranchiseInput = {
    where: tracking_historyWhereUniqueInput
    update: XOR<tracking_historyUpdateWithoutFranchiseInput, tracking_historyUncheckedUpdateWithoutFranchiseInput>
    create: XOR<tracking_historyCreateWithoutFranchiseInput, tracking_historyUncheckedCreateWithoutFranchiseInput>
  }

  export type tracking_historyUpdateWithWhereUniqueWithoutFranchiseInput = {
    where: tracking_historyWhereUniqueInput
    data: XOR<tracking_historyUpdateWithoutFranchiseInput, tracking_historyUncheckedUpdateWithoutFranchiseInput>
  }

  export type tracking_historyUpdateManyWithWhereWithoutFranchiseInput = {
    where: tracking_historyScalarWhereInput
    data: XOR<tracking_historyUpdateManyMutationInput, tracking_historyUncheckedUpdateManyWithoutFranchiseInput>
  }

  export type tracking_historyScalarWhereInput = {
    AND?: tracking_historyScalarWhereInput | tracking_historyScalarWhereInput[]
    OR?: tracking_historyScalarWhereInput[]
    NOT?: tracking_historyScalarWhereInput | tracking_historyScalarWhereInput[]
    id?: StringFilter<"tracking_history"> | string
    created_at?: DateTimeFilter<"tracking_history"> | Date | string
    created_by?: StringFilter<"tracking_history"> | string
    updated_at?: DateTimeNullableFilter<"tracking_history"> | Date | string | null
    updated_by?: StringNullableFilter<"tracking_history"> | string | null
    inflow_url?: StringNullableFilter<"tracking_history"> | string | null
    ip?: StringNullableFilter<"tracking_history"> | string | null
    parameter_name?: StringNullableFilter<"tracking_history"> | string | null
    franchise_id?: StringNullableFilter<"tracking_history"> | string | null
    lecture_id?: StringFilter<"tracking_history"> | string
    medium_id?: StringNullableFilter<"tracking_history"> | string | null
    member_id?: StringFilter<"tracking_history"> | string
    merchant_id?: StringNullableFilter<"tracking_history"> | string | null
  }

  export type teacherCreateWithoutLectureInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise?: franchiseCreateNestedOneWithoutTeacherInput
  }

  export type teacherUncheckedCreateWithoutLectureInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise_id?: string | null
  }

  export type teacherCreateOrConnectWithoutLectureInput = {
    where: teacherWhereUniqueInput
    create: XOR<teacherCreateWithoutLectureInput, teacherUncheckedCreateWithoutLectureInput>
  }

  export type franchiseCreateWithoutLectureInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    customer?: customerCreateNestedManyWithoutFranchiseInput
    upload_file?: upload_fileCreateNestedOneWithoutFranchiseInput
    medium?: mediumCreateNestedManyWithoutFranchiseInput
    member?: memberCreateNestedManyWithoutFranchiseInput
    merchant?: merchantCreateNestedManyWithoutFranchiseInput
    teacher?: teacherCreateNestedManyWithoutFranchiseInput
    tracking?: trackingCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseUncheckedCreateWithoutLectureInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    logo_img?: string | null
    customer?: customerUncheckedCreateNestedManyWithoutFranchiseInput
    medium?: mediumUncheckedCreateNestedManyWithoutFranchiseInput
    member?: memberUncheckedCreateNestedManyWithoutFranchiseInput
    merchant?: merchantUncheckedCreateNestedManyWithoutFranchiseInput
    teacher?: teacherUncheckedCreateNestedManyWithoutFranchiseInput
    tracking?: trackingUncheckedCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseCreateOrConnectWithoutLectureInput = {
    where: franchiseWhereUniqueInput
    create: XOR<franchiseCreateWithoutLectureInput, franchiseUncheckedCreateWithoutLectureInput>
  }

  export type trackingCreateWithoutLectureInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    ad_cost: bigint | number
    parameter_name: string
    published_at?: Date | string | null
    franchise?: franchiseCreateNestedOneWithoutTrackingInput
    medium: mediumCreateNestedOneWithoutTrackingInput
    merchant: merchantCreateNestedOneWithoutTrackingInput
  }

  export type trackingUncheckedCreateWithoutLectureInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    ad_cost: bigint | number
    parameter_name: string
    franchise_id?: string | null
    medium_id: string
    merchant_id: string
    published_at?: Date | string | null
  }

  export type trackingCreateOrConnectWithoutLectureInput = {
    where: trackingWhereUniqueInput
    create: XOR<trackingCreateWithoutLectureInput, trackingUncheckedCreateWithoutLectureInput>
  }

  export type trackingCreateManyLectureInputEnvelope = {
    data: trackingCreateManyLectureInput | trackingCreateManyLectureInput[]
    skipDuplicates?: boolean
  }

  export type tracking_historyCreateWithoutLectureInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    franchise?: franchiseCreateNestedOneWithoutTracking_historyInput
    member: memberCreateNestedOneWithoutTracking_historyInput
    medium?: mediumCreateNestedOneWithoutTracking_historyInput
    merchant?: merchantCreateNestedOneWithoutTracking_historyInput
  }

  export type tracking_historyUncheckedCreateWithoutLectureInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    franchise_id?: string | null
    medium_id?: string | null
    member_id: string
    merchant_id?: string | null
  }

  export type tracking_historyCreateOrConnectWithoutLectureInput = {
    where: tracking_historyWhereUniqueInput
    create: XOR<tracking_historyCreateWithoutLectureInput, tracking_historyUncheckedCreateWithoutLectureInput>
  }

  export type tracking_historyCreateManyLectureInputEnvelope = {
    data: tracking_historyCreateManyLectureInput | tracking_historyCreateManyLectureInput[]
    skipDuplicates?: boolean
  }

  export type teacherUpsertWithoutLectureInput = {
    update: XOR<teacherUpdateWithoutLectureInput, teacherUncheckedUpdateWithoutLectureInput>
    create: XOR<teacherCreateWithoutLectureInput, teacherUncheckedCreateWithoutLectureInput>
    where?: teacherWhereInput
  }

  export type teacherUpdateToOneWithWhereWithoutLectureInput = {
    where?: teacherWhereInput
    data: XOR<teacherUpdateWithoutLectureInput, teacherUncheckedUpdateWithoutLectureInput>
  }

  export type teacherUpdateWithoutLectureInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise?: franchiseUpdateOneWithoutTeacherNestedInput
  }

  export type teacherUncheckedUpdateWithoutLectureInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type franchiseUpsertWithoutLectureInput = {
    update: XOR<franchiseUpdateWithoutLectureInput, franchiseUncheckedUpdateWithoutLectureInput>
    create: XOR<franchiseCreateWithoutLectureInput, franchiseUncheckedCreateWithoutLectureInput>
    where?: franchiseWhereInput
  }

  export type franchiseUpdateToOneWithWhereWithoutLectureInput = {
    where?: franchiseWhereInput
    data: XOR<franchiseUpdateWithoutLectureInput, franchiseUncheckedUpdateWithoutLectureInput>
  }

  export type franchiseUpdateWithoutLectureInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUpdateManyWithoutFranchiseNestedInput
    upload_file?: upload_fileUpdateOneWithoutFranchiseNestedInput
    medium?: mediumUpdateManyWithoutFranchiseNestedInput
    member?: memberUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutFranchiseNestedInput
  }

  export type franchiseUncheckedUpdateWithoutLectureInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    logo_img?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUncheckedUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUncheckedUpdateManyWithoutFranchiseNestedInput
    member?: memberUncheckedUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUncheckedUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type trackingUpsertWithWhereUniqueWithoutLectureInput = {
    where: trackingWhereUniqueInput
    update: XOR<trackingUpdateWithoutLectureInput, trackingUncheckedUpdateWithoutLectureInput>
    create: XOR<trackingCreateWithoutLectureInput, trackingUncheckedCreateWithoutLectureInput>
  }

  export type trackingUpdateWithWhereUniqueWithoutLectureInput = {
    where: trackingWhereUniqueInput
    data: XOR<trackingUpdateWithoutLectureInput, trackingUncheckedUpdateWithoutLectureInput>
  }

  export type trackingUpdateManyWithWhereWithoutLectureInput = {
    where: trackingScalarWhereInput
    data: XOR<trackingUpdateManyMutationInput, trackingUncheckedUpdateManyWithoutLectureInput>
  }

  export type tracking_historyUpsertWithWhereUniqueWithoutLectureInput = {
    where: tracking_historyWhereUniqueInput
    update: XOR<tracking_historyUpdateWithoutLectureInput, tracking_historyUncheckedUpdateWithoutLectureInput>
    create: XOR<tracking_historyCreateWithoutLectureInput, tracking_historyUncheckedCreateWithoutLectureInput>
  }

  export type tracking_historyUpdateWithWhereUniqueWithoutLectureInput = {
    where: tracking_historyWhereUniqueInput
    data: XOR<tracking_historyUpdateWithoutLectureInput, tracking_historyUncheckedUpdateWithoutLectureInput>
  }

  export type tracking_historyUpdateManyWithWhereWithoutLectureInput = {
    where: tracking_historyScalarWhereInput
    data: XOR<tracking_historyUpdateManyMutationInput, tracking_historyUncheckedUpdateManyWithoutLectureInput>
  }

  export type franchiseCreateWithoutMediumInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    customer?: customerCreateNestedManyWithoutFranchiseInput
    upload_file?: upload_fileCreateNestedOneWithoutFranchiseInput
    lecture?: lectureCreateNestedManyWithoutFranchiseInput
    member?: memberCreateNestedManyWithoutFranchiseInput
    merchant?: merchantCreateNestedManyWithoutFranchiseInput
    teacher?: teacherCreateNestedManyWithoutFranchiseInput
    tracking?: trackingCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseUncheckedCreateWithoutMediumInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    logo_img?: string | null
    customer?: customerUncheckedCreateNestedManyWithoutFranchiseInput
    lecture?: lectureUncheckedCreateNestedManyWithoutFranchiseInput
    member?: memberUncheckedCreateNestedManyWithoutFranchiseInput
    merchant?: merchantUncheckedCreateNestedManyWithoutFranchiseInput
    teacher?: teacherUncheckedCreateNestedManyWithoutFranchiseInput
    tracking?: trackingUncheckedCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseCreateOrConnectWithoutMediumInput = {
    where: franchiseWhereUniqueInput
    create: XOR<franchiseCreateWithoutMediumInput, franchiseUncheckedCreateWithoutMediumInput>
  }

  export type trackingCreateWithoutMediumInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    ad_cost: bigint | number
    parameter_name: string
    published_at?: Date | string | null
    franchise?: franchiseCreateNestedOneWithoutTrackingInput
    lecture: lectureCreateNestedOneWithoutTrackingInput
    merchant: merchantCreateNestedOneWithoutTrackingInput
  }

  export type trackingUncheckedCreateWithoutMediumInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    ad_cost: bigint | number
    parameter_name: string
    franchise_id?: string | null
    lecture_id: string
    merchant_id: string
    published_at?: Date | string | null
  }

  export type trackingCreateOrConnectWithoutMediumInput = {
    where: trackingWhereUniqueInput
    create: XOR<trackingCreateWithoutMediumInput, trackingUncheckedCreateWithoutMediumInput>
  }

  export type trackingCreateManyMediumInputEnvelope = {
    data: trackingCreateManyMediumInput | trackingCreateManyMediumInput[]
    skipDuplicates?: boolean
  }

  export type tracking_historyCreateWithoutMediumInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    franchise?: franchiseCreateNestedOneWithoutTracking_historyInput
    member: memberCreateNestedOneWithoutTracking_historyInput
    merchant?: merchantCreateNestedOneWithoutTracking_historyInput
    lecture: lectureCreateNestedOneWithoutTracking_historyInput
  }

  export type tracking_historyUncheckedCreateWithoutMediumInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    franchise_id?: string | null
    lecture_id: string
    member_id: string
    merchant_id?: string | null
  }

  export type tracking_historyCreateOrConnectWithoutMediumInput = {
    where: tracking_historyWhereUniqueInput
    create: XOR<tracking_historyCreateWithoutMediumInput, tracking_historyUncheckedCreateWithoutMediumInput>
  }

  export type tracking_historyCreateManyMediumInputEnvelope = {
    data: tracking_historyCreateManyMediumInput | tracking_historyCreateManyMediumInput[]
    skipDuplicates?: boolean
  }

  export type franchiseUpsertWithoutMediumInput = {
    update: XOR<franchiseUpdateWithoutMediumInput, franchiseUncheckedUpdateWithoutMediumInput>
    create: XOR<franchiseCreateWithoutMediumInput, franchiseUncheckedCreateWithoutMediumInput>
    where?: franchiseWhereInput
  }

  export type franchiseUpdateToOneWithWhereWithoutMediumInput = {
    where?: franchiseWhereInput
    data: XOR<franchiseUpdateWithoutMediumInput, franchiseUncheckedUpdateWithoutMediumInput>
  }

  export type franchiseUpdateWithoutMediumInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUpdateManyWithoutFranchiseNestedInput
    upload_file?: upload_fileUpdateOneWithoutFranchiseNestedInput
    lecture?: lectureUpdateManyWithoutFranchiseNestedInput
    member?: memberUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutFranchiseNestedInput
  }

  export type franchiseUncheckedUpdateWithoutMediumInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    logo_img?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUncheckedUpdateManyWithoutFranchiseNestedInput
    lecture?: lectureUncheckedUpdateManyWithoutFranchiseNestedInput
    member?: memberUncheckedUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUncheckedUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type trackingUpsertWithWhereUniqueWithoutMediumInput = {
    where: trackingWhereUniqueInput
    update: XOR<trackingUpdateWithoutMediumInput, trackingUncheckedUpdateWithoutMediumInput>
    create: XOR<trackingCreateWithoutMediumInput, trackingUncheckedCreateWithoutMediumInput>
  }

  export type trackingUpdateWithWhereUniqueWithoutMediumInput = {
    where: trackingWhereUniqueInput
    data: XOR<trackingUpdateWithoutMediumInput, trackingUncheckedUpdateWithoutMediumInput>
  }

  export type trackingUpdateManyWithWhereWithoutMediumInput = {
    where: trackingScalarWhereInput
    data: XOR<trackingUpdateManyMutationInput, trackingUncheckedUpdateManyWithoutMediumInput>
  }

  export type tracking_historyUpsertWithWhereUniqueWithoutMediumInput = {
    where: tracking_historyWhereUniqueInput
    update: XOR<tracking_historyUpdateWithoutMediumInput, tracking_historyUncheckedUpdateWithoutMediumInput>
    create: XOR<tracking_historyCreateWithoutMediumInput, tracking_historyUncheckedCreateWithoutMediumInput>
  }

  export type tracking_historyUpdateWithWhereUniqueWithoutMediumInput = {
    where: tracking_historyWhereUniqueInput
    data: XOR<tracking_historyUpdateWithoutMediumInput, tracking_historyUncheckedUpdateWithoutMediumInput>
  }

  export type tracking_historyUpdateManyWithWhereWithoutMediumInput = {
    where: tracking_historyScalarWhereInput
    data: XOR<tracking_historyUpdateManyMutationInput, tracking_historyUncheckedUpdateManyWithoutMediumInput>
  }

  export type franchiseCreateWithoutMemberInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    customer?: customerCreateNestedManyWithoutFranchiseInput
    upload_file?: upload_fileCreateNestedOneWithoutFranchiseInput
    lecture?: lectureCreateNestedManyWithoutFranchiseInput
    medium?: mediumCreateNestedManyWithoutFranchiseInput
    merchant?: merchantCreateNestedManyWithoutFranchiseInput
    teacher?: teacherCreateNestedManyWithoutFranchiseInput
    tracking?: trackingCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseUncheckedCreateWithoutMemberInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    logo_img?: string | null
    customer?: customerUncheckedCreateNestedManyWithoutFranchiseInput
    lecture?: lectureUncheckedCreateNestedManyWithoutFranchiseInput
    medium?: mediumUncheckedCreateNestedManyWithoutFranchiseInput
    merchant?: merchantUncheckedCreateNestedManyWithoutFranchiseInput
    teacher?: teacherUncheckedCreateNestedManyWithoutFranchiseInput
    tracking?: trackingUncheckedCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseCreateOrConnectWithoutMemberInput = {
    where: franchiseWhereUniqueInput
    create: XOR<franchiseCreateWithoutMemberInput, franchiseUncheckedCreateWithoutMemberInput>
  }

  export type tracking_historyCreateWithoutMemberInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    franchise?: franchiseCreateNestedOneWithoutTracking_historyInput
    medium?: mediumCreateNestedOneWithoutTracking_historyInput
    merchant?: merchantCreateNestedOneWithoutTracking_historyInput
    lecture: lectureCreateNestedOneWithoutTracking_historyInput
  }

  export type tracking_historyUncheckedCreateWithoutMemberInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    franchise_id?: string | null
    lecture_id: string
    medium_id?: string | null
    merchant_id?: string | null
  }

  export type tracking_historyCreateOrConnectWithoutMemberInput = {
    where: tracking_historyWhereUniqueInput
    create: XOR<tracking_historyCreateWithoutMemberInput, tracking_historyUncheckedCreateWithoutMemberInput>
  }

  export type tracking_historyCreateManyMemberInputEnvelope = {
    data: tracking_historyCreateManyMemberInput | tracking_historyCreateManyMemberInput[]
    skipDuplicates?: boolean
  }

  export type franchiseUpsertWithoutMemberInput = {
    update: XOR<franchiseUpdateWithoutMemberInput, franchiseUncheckedUpdateWithoutMemberInput>
    create: XOR<franchiseCreateWithoutMemberInput, franchiseUncheckedCreateWithoutMemberInput>
    where?: franchiseWhereInput
  }

  export type franchiseUpdateToOneWithWhereWithoutMemberInput = {
    where?: franchiseWhereInput
    data: XOR<franchiseUpdateWithoutMemberInput, franchiseUncheckedUpdateWithoutMemberInput>
  }

  export type franchiseUpdateWithoutMemberInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUpdateManyWithoutFranchiseNestedInput
    upload_file?: upload_fileUpdateOneWithoutFranchiseNestedInput
    lecture?: lectureUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutFranchiseNestedInput
  }

  export type franchiseUncheckedUpdateWithoutMemberInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    logo_img?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUncheckedUpdateManyWithoutFranchiseNestedInput
    lecture?: lectureUncheckedUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUncheckedUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUncheckedUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type tracking_historyUpsertWithWhereUniqueWithoutMemberInput = {
    where: tracking_historyWhereUniqueInput
    update: XOR<tracking_historyUpdateWithoutMemberInput, tracking_historyUncheckedUpdateWithoutMemberInput>
    create: XOR<tracking_historyCreateWithoutMemberInput, tracking_historyUncheckedCreateWithoutMemberInput>
  }

  export type tracking_historyUpdateWithWhereUniqueWithoutMemberInput = {
    where: tracking_historyWhereUniqueInput
    data: XOR<tracking_historyUpdateWithoutMemberInput, tracking_historyUncheckedUpdateWithoutMemberInput>
  }

  export type tracking_historyUpdateManyWithWhereWithoutMemberInput = {
    where: tracking_historyScalarWhereInput
    data: XOR<tracking_historyUpdateManyMutationInput, tracking_historyUncheckedUpdateManyWithoutMemberInput>
  }

  export type franchiseCreateWithoutMerchantInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    customer?: customerCreateNestedManyWithoutFranchiseInput
    upload_file?: upload_fileCreateNestedOneWithoutFranchiseInput
    lecture?: lectureCreateNestedManyWithoutFranchiseInput
    medium?: mediumCreateNestedManyWithoutFranchiseInput
    member?: memberCreateNestedManyWithoutFranchiseInput
    teacher?: teacherCreateNestedManyWithoutFranchiseInput
    tracking?: trackingCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseUncheckedCreateWithoutMerchantInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    logo_img?: string | null
    customer?: customerUncheckedCreateNestedManyWithoutFranchiseInput
    lecture?: lectureUncheckedCreateNestedManyWithoutFranchiseInput
    medium?: mediumUncheckedCreateNestedManyWithoutFranchiseInput
    member?: memberUncheckedCreateNestedManyWithoutFranchiseInput
    teacher?: teacherUncheckedCreateNestedManyWithoutFranchiseInput
    tracking?: trackingUncheckedCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseCreateOrConnectWithoutMerchantInput = {
    where: franchiseWhereUniqueInput
    create: XOR<franchiseCreateWithoutMerchantInput, franchiseUncheckedCreateWithoutMerchantInput>
  }

  export type trackingCreateWithoutMerchantInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    ad_cost: bigint | number
    parameter_name: string
    published_at?: Date | string | null
    franchise?: franchiseCreateNestedOneWithoutTrackingInput
    lecture: lectureCreateNestedOneWithoutTrackingInput
    medium: mediumCreateNestedOneWithoutTrackingInput
  }

  export type trackingUncheckedCreateWithoutMerchantInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    ad_cost: bigint | number
    parameter_name: string
    franchise_id?: string | null
    lecture_id: string
    medium_id: string
    published_at?: Date | string | null
  }

  export type trackingCreateOrConnectWithoutMerchantInput = {
    where: trackingWhereUniqueInput
    create: XOR<trackingCreateWithoutMerchantInput, trackingUncheckedCreateWithoutMerchantInput>
  }

  export type trackingCreateManyMerchantInputEnvelope = {
    data: trackingCreateManyMerchantInput | trackingCreateManyMerchantInput[]
    skipDuplicates?: boolean
  }

  export type tracking_historyCreateWithoutMerchantInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    franchise?: franchiseCreateNestedOneWithoutTracking_historyInput
    member: memberCreateNestedOneWithoutTracking_historyInput
    medium?: mediumCreateNestedOneWithoutTracking_historyInput
    lecture: lectureCreateNestedOneWithoutTracking_historyInput
  }

  export type tracking_historyUncheckedCreateWithoutMerchantInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    franchise_id?: string | null
    lecture_id: string
    medium_id?: string | null
    member_id: string
  }

  export type tracking_historyCreateOrConnectWithoutMerchantInput = {
    where: tracking_historyWhereUniqueInput
    create: XOR<tracking_historyCreateWithoutMerchantInput, tracking_historyUncheckedCreateWithoutMerchantInput>
  }

  export type tracking_historyCreateManyMerchantInputEnvelope = {
    data: tracking_historyCreateManyMerchantInput | tracking_historyCreateManyMerchantInput[]
    skipDuplicates?: boolean
  }

  export type franchiseUpsertWithoutMerchantInput = {
    update: XOR<franchiseUpdateWithoutMerchantInput, franchiseUncheckedUpdateWithoutMerchantInput>
    create: XOR<franchiseCreateWithoutMerchantInput, franchiseUncheckedCreateWithoutMerchantInput>
    where?: franchiseWhereInput
  }

  export type franchiseUpdateToOneWithWhereWithoutMerchantInput = {
    where?: franchiseWhereInput
    data: XOR<franchiseUpdateWithoutMerchantInput, franchiseUncheckedUpdateWithoutMerchantInput>
  }

  export type franchiseUpdateWithoutMerchantInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUpdateManyWithoutFranchiseNestedInput
    upload_file?: upload_fileUpdateOneWithoutFranchiseNestedInput
    lecture?: lectureUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUpdateManyWithoutFranchiseNestedInput
    member?: memberUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutFranchiseNestedInput
  }

  export type franchiseUncheckedUpdateWithoutMerchantInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    logo_img?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUncheckedUpdateManyWithoutFranchiseNestedInput
    lecture?: lectureUncheckedUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUncheckedUpdateManyWithoutFranchiseNestedInput
    member?: memberUncheckedUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type trackingUpsertWithWhereUniqueWithoutMerchantInput = {
    where: trackingWhereUniqueInput
    update: XOR<trackingUpdateWithoutMerchantInput, trackingUncheckedUpdateWithoutMerchantInput>
    create: XOR<trackingCreateWithoutMerchantInput, trackingUncheckedCreateWithoutMerchantInput>
  }

  export type trackingUpdateWithWhereUniqueWithoutMerchantInput = {
    where: trackingWhereUniqueInput
    data: XOR<trackingUpdateWithoutMerchantInput, trackingUncheckedUpdateWithoutMerchantInput>
  }

  export type trackingUpdateManyWithWhereWithoutMerchantInput = {
    where: trackingScalarWhereInput
    data: XOR<trackingUpdateManyMutationInput, trackingUncheckedUpdateManyWithoutMerchantInput>
  }

  export type tracking_historyUpsertWithWhereUniqueWithoutMerchantInput = {
    where: tracking_historyWhereUniqueInput
    update: XOR<tracking_historyUpdateWithoutMerchantInput, tracking_historyUncheckedUpdateWithoutMerchantInput>
    create: XOR<tracking_historyCreateWithoutMerchantInput, tracking_historyUncheckedCreateWithoutMerchantInput>
  }

  export type tracking_historyUpdateWithWhereUniqueWithoutMerchantInput = {
    where: tracking_historyWhereUniqueInput
    data: XOR<tracking_historyUpdateWithoutMerchantInput, tracking_historyUncheckedUpdateWithoutMerchantInput>
  }

  export type tracking_historyUpdateManyWithWhereWithoutMerchantInput = {
    where: tracking_historyScalarWhereInput
    data: XOR<tracking_historyUpdateManyMutationInput, tracking_historyUncheckedUpdateManyWithoutMerchantInput>
  }

  export type lectureCreateWithoutTeacherInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    is_paid: boolean
    landing_url?: string | null
    name: string
    franchise?: franchiseCreateNestedOneWithoutLectureInput
    tracking?: trackingCreateNestedManyWithoutLectureInput
    tracking_history?: tracking_historyCreateNestedManyWithoutLectureInput
  }

  export type lectureUncheckedCreateWithoutTeacherInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    is_paid: boolean
    landing_url?: string | null
    name: string
    franchise_id?: string | null
    tracking?: trackingUncheckedCreateNestedManyWithoutLectureInput
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutLectureInput
  }

  export type lectureCreateOrConnectWithoutTeacherInput = {
    where: lectureWhereUniqueInput
    create: XOR<lectureCreateWithoutTeacherInput, lectureUncheckedCreateWithoutTeacherInput>
  }

  export type lectureCreateManyTeacherInputEnvelope = {
    data: lectureCreateManyTeacherInput | lectureCreateManyTeacherInput[]
    skipDuplicates?: boolean
  }

  export type franchiseCreateWithoutTeacherInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    customer?: customerCreateNestedManyWithoutFranchiseInput
    upload_file?: upload_fileCreateNestedOneWithoutFranchiseInput
    lecture?: lectureCreateNestedManyWithoutFranchiseInput
    medium?: mediumCreateNestedManyWithoutFranchiseInput
    member?: memberCreateNestedManyWithoutFranchiseInput
    merchant?: merchantCreateNestedManyWithoutFranchiseInput
    tracking?: trackingCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseUncheckedCreateWithoutTeacherInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    logo_img?: string | null
    customer?: customerUncheckedCreateNestedManyWithoutFranchiseInput
    lecture?: lectureUncheckedCreateNestedManyWithoutFranchiseInput
    medium?: mediumUncheckedCreateNestedManyWithoutFranchiseInput
    member?: memberUncheckedCreateNestedManyWithoutFranchiseInput
    merchant?: merchantUncheckedCreateNestedManyWithoutFranchiseInput
    tracking?: trackingUncheckedCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseCreateOrConnectWithoutTeacherInput = {
    where: franchiseWhereUniqueInput
    create: XOR<franchiseCreateWithoutTeacherInput, franchiseUncheckedCreateWithoutTeacherInput>
  }

  export type lectureUpsertWithWhereUniqueWithoutTeacherInput = {
    where: lectureWhereUniqueInput
    update: XOR<lectureUpdateWithoutTeacherInput, lectureUncheckedUpdateWithoutTeacherInput>
    create: XOR<lectureCreateWithoutTeacherInput, lectureUncheckedCreateWithoutTeacherInput>
  }

  export type lectureUpdateWithWhereUniqueWithoutTeacherInput = {
    where: lectureWhereUniqueInput
    data: XOR<lectureUpdateWithoutTeacherInput, lectureUncheckedUpdateWithoutTeacherInput>
  }

  export type lectureUpdateManyWithWhereWithoutTeacherInput = {
    where: lectureScalarWhereInput
    data: XOR<lectureUpdateManyMutationInput, lectureUncheckedUpdateManyWithoutTeacherInput>
  }

  export type franchiseUpsertWithoutTeacherInput = {
    update: XOR<franchiseUpdateWithoutTeacherInput, franchiseUncheckedUpdateWithoutTeacherInput>
    create: XOR<franchiseCreateWithoutTeacherInput, franchiseUncheckedCreateWithoutTeacherInput>
    where?: franchiseWhereInput
  }

  export type franchiseUpdateToOneWithWhereWithoutTeacherInput = {
    where?: franchiseWhereInput
    data: XOR<franchiseUpdateWithoutTeacherInput, franchiseUncheckedUpdateWithoutTeacherInput>
  }

  export type franchiseUpdateWithoutTeacherInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUpdateManyWithoutFranchiseNestedInput
    upload_file?: upload_fileUpdateOneWithoutFranchiseNestedInput
    lecture?: lectureUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUpdateManyWithoutFranchiseNestedInput
    member?: memberUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutFranchiseNestedInput
  }

  export type franchiseUncheckedUpdateWithoutTeacherInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    logo_img?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUncheckedUpdateManyWithoutFranchiseNestedInput
    lecture?: lectureUncheckedUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUncheckedUpdateManyWithoutFranchiseNestedInput
    member?: memberUncheckedUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type franchiseCreateWithoutTrackingInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    customer?: customerCreateNestedManyWithoutFranchiseInput
    upload_file?: upload_fileCreateNestedOneWithoutFranchiseInput
    lecture?: lectureCreateNestedManyWithoutFranchiseInput
    medium?: mediumCreateNestedManyWithoutFranchiseInput
    member?: memberCreateNestedManyWithoutFranchiseInput
    merchant?: merchantCreateNestedManyWithoutFranchiseInput
    teacher?: teacherCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseUncheckedCreateWithoutTrackingInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    logo_img?: string | null
    customer?: customerUncheckedCreateNestedManyWithoutFranchiseInput
    lecture?: lectureUncheckedCreateNestedManyWithoutFranchiseInput
    medium?: mediumUncheckedCreateNestedManyWithoutFranchiseInput
    member?: memberUncheckedCreateNestedManyWithoutFranchiseInput
    merchant?: merchantUncheckedCreateNestedManyWithoutFranchiseInput
    teacher?: teacherUncheckedCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseCreateOrConnectWithoutTrackingInput = {
    where: franchiseWhereUniqueInput
    create: XOR<franchiseCreateWithoutTrackingInput, franchiseUncheckedCreateWithoutTrackingInput>
  }

  export type lectureCreateWithoutTrackingInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    is_paid: boolean
    landing_url?: string | null
    name: string
    teacher?: teacherCreateNestedOneWithoutLectureInput
    franchise?: franchiseCreateNestedOneWithoutLectureInput
    tracking_history?: tracking_historyCreateNestedManyWithoutLectureInput
  }

  export type lectureUncheckedCreateWithoutTrackingInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    is_paid: boolean
    landing_url?: string | null
    name: string
    franchise_id?: string | null
    teacher_id?: string | null
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutLectureInput
  }

  export type lectureCreateOrConnectWithoutTrackingInput = {
    where: lectureWhereUniqueInput
    create: XOR<lectureCreateWithoutTrackingInput, lectureUncheckedCreateWithoutTrackingInput>
  }

  export type mediumCreateWithoutTrackingInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise?: franchiseCreateNestedOneWithoutMediumInput
    tracking_history?: tracking_historyCreateNestedManyWithoutMediumInput
  }

  export type mediumUncheckedCreateWithoutTrackingInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise_id?: string | null
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutMediumInput
  }

  export type mediumCreateOrConnectWithoutTrackingInput = {
    where: mediumWhereUniqueInput
    create: XOR<mediumCreateWithoutTrackingInput, mediumUncheckedCreateWithoutTrackingInput>
  }

  export type merchantCreateWithoutTrackingInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise?: franchiseCreateNestedOneWithoutMerchantInput
    tracking_history?: tracking_historyCreateNestedManyWithoutMerchantInput
  }

  export type merchantUncheckedCreateWithoutTrackingInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise_id?: string | null
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutMerchantInput
  }

  export type merchantCreateOrConnectWithoutTrackingInput = {
    where: merchantWhereUniqueInput
    create: XOR<merchantCreateWithoutTrackingInput, merchantUncheckedCreateWithoutTrackingInput>
  }

  export type franchiseUpsertWithoutTrackingInput = {
    update: XOR<franchiseUpdateWithoutTrackingInput, franchiseUncheckedUpdateWithoutTrackingInput>
    create: XOR<franchiseCreateWithoutTrackingInput, franchiseUncheckedCreateWithoutTrackingInput>
    where?: franchiseWhereInput
  }

  export type franchiseUpdateToOneWithWhereWithoutTrackingInput = {
    where?: franchiseWhereInput
    data: XOR<franchiseUpdateWithoutTrackingInput, franchiseUncheckedUpdateWithoutTrackingInput>
  }

  export type franchiseUpdateWithoutTrackingInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUpdateManyWithoutFranchiseNestedInput
    upload_file?: upload_fileUpdateOneWithoutFranchiseNestedInput
    lecture?: lectureUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUpdateManyWithoutFranchiseNestedInput
    member?: memberUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutFranchiseNestedInput
  }

  export type franchiseUncheckedUpdateWithoutTrackingInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    logo_img?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUncheckedUpdateManyWithoutFranchiseNestedInput
    lecture?: lectureUncheckedUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUncheckedUpdateManyWithoutFranchiseNestedInput
    member?: memberUncheckedUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUncheckedUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type lectureUpsertWithoutTrackingInput = {
    update: XOR<lectureUpdateWithoutTrackingInput, lectureUncheckedUpdateWithoutTrackingInput>
    create: XOR<lectureCreateWithoutTrackingInput, lectureUncheckedCreateWithoutTrackingInput>
    where?: lectureWhereInput
  }

  export type lectureUpdateToOneWithWhereWithoutTrackingInput = {
    where?: lectureWhereInput
    data: XOR<lectureUpdateWithoutTrackingInput, lectureUncheckedUpdateWithoutTrackingInput>
  }

  export type lectureUpdateWithoutTrackingInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    is_paid?: BoolFieldUpdateOperationsInput | boolean
    landing_url?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    teacher?: teacherUpdateOneWithoutLectureNestedInput
    franchise?: franchiseUpdateOneWithoutLectureNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutLectureNestedInput
  }

  export type lectureUncheckedUpdateWithoutTrackingInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    is_paid?: BoolFieldUpdateOperationsInput | boolean
    landing_url?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    teacher_id?: NullableStringFieldUpdateOperationsInput | string | null
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutLectureNestedInput
  }

  export type mediumUpsertWithoutTrackingInput = {
    update: XOR<mediumUpdateWithoutTrackingInput, mediumUncheckedUpdateWithoutTrackingInput>
    create: XOR<mediumCreateWithoutTrackingInput, mediumUncheckedCreateWithoutTrackingInput>
    where?: mediumWhereInput
  }

  export type mediumUpdateToOneWithWhereWithoutTrackingInput = {
    where?: mediumWhereInput
    data: XOR<mediumUpdateWithoutTrackingInput, mediumUncheckedUpdateWithoutTrackingInput>
  }

  export type mediumUpdateWithoutTrackingInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise?: franchiseUpdateOneWithoutMediumNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutMediumNestedInput
  }

  export type mediumUncheckedUpdateWithoutTrackingInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutMediumNestedInput
  }

  export type merchantUpsertWithoutTrackingInput = {
    update: XOR<merchantUpdateWithoutTrackingInput, merchantUncheckedUpdateWithoutTrackingInput>
    create: XOR<merchantCreateWithoutTrackingInput, merchantUncheckedCreateWithoutTrackingInput>
    where?: merchantWhereInput
  }

  export type merchantUpdateToOneWithWhereWithoutTrackingInput = {
    where?: merchantWhereInput
    data: XOR<merchantUpdateWithoutTrackingInput, merchantUncheckedUpdateWithoutTrackingInput>
  }

  export type merchantUpdateWithoutTrackingInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise?: franchiseUpdateOneWithoutMerchantNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutMerchantNestedInput
  }

  export type merchantUncheckedUpdateWithoutTrackingInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutMerchantNestedInput
  }

  export type franchiseCreateWithoutTracking_historyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    customer?: customerCreateNestedManyWithoutFranchiseInput
    upload_file?: upload_fileCreateNestedOneWithoutFranchiseInput
    lecture?: lectureCreateNestedManyWithoutFranchiseInput
    medium?: mediumCreateNestedManyWithoutFranchiseInput
    member?: memberCreateNestedManyWithoutFranchiseInput
    merchant?: merchantCreateNestedManyWithoutFranchiseInput
    teacher?: teacherCreateNestedManyWithoutFranchiseInput
    tracking?: trackingCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseUncheckedCreateWithoutTracking_historyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    logo_img?: string | null
    customer?: customerUncheckedCreateNestedManyWithoutFranchiseInput
    lecture?: lectureUncheckedCreateNestedManyWithoutFranchiseInput
    medium?: mediumUncheckedCreateNestedManyWithoutFranchiseInput
    member?: memberUncheckedCreateNestedManyWithoutFranchiseInput
    merchant?: merchantUncheckedCreateNestedManyWithoutFranchiseInput
    teacher?: teacherUncheckedCreateNestedManyWithoutFranchiseInput
    tracking?: trackingUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseCreateOrConnectWithoutTracking_historyInput = {
    where: franchiseWhereUniqueInput
    create: XOR<franchiseCreateWithoutTracking_historyInput, franchiseUncheckedCreateWithoutTracking_historyInput>
  }

  export type memberCreateWithoutTracking_historyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    billing_phone?: string | null
    first_name?: string | null
    franchise?: franchiseCreateNestedOneWithoutMemberInput
  }

  export type memberUncheckedCreateWithoutTracking_historyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    billing_phone?: string | null
    first_name?: string | null
    franchise_id?: string | null
  }

  export type memberCreateOrConnectWithoutTracking_historyInput = {
    where: memberWhereUniqueInput
    create: XOR<memberCreateWithoutTracking_historyInput, memberUncheckedCreateWithoutTracking_historyInput>
  }

  export type mediumCreateWithoutTracking_historyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise?: franchiseCreateNestedOneWithoutMediumInput
    tracking?: trackingCreateNestedManyWithoutMediumInput
  }

  export type mediumUncheckedCreateWithoutTracking_historyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise_id?: string | null
    tracking?: trackingUncheckedCreateNestedManyWithoutMediumInput
  }

  export type mediumCreateOrConnectWithoutTracking_historyInput = {
    where: mediumWhereUniqueInput
    create: XOR<mediumCreateWithoutTracking_historyInput, mediumUncheckedCreateWithoutTracking_historyInput>
  }

  export type merchantCreateWithoutTracking_historyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise?: franchiseCreateNestedOneWithoutMerchantInput
    tracking?: trackingCreateNestedManyWithoutMerchantInput
  }

  export type merchantUncheckedCreateWithoutTracking_historyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
    franchise_id?: string | null
    tracking?: trackingUncheckedCreateNestedManyWithoutMerchantInput
  }

  export type merchantCreateOrConnectWithoutTracking_historyInput = {
    where: merchantWhereUniqueInput
    create: XOR<merchantCreateWithoutTracking_historyInput, merchantUncheckedCreateWithoutTracking_historyInput>
  }

  export type lectureCreateWithoutTracking_historyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    is_paid: boolean
    landing_url?: string | null
    name: string
    teacher?: teacherCreateNestedOneWithoutLectureInput
    franchise?: franchiseCreateNestedOneWithoutLectureInput
    tracking?: trackingCreateNestedManyWithoutLectureInput
  }

  export type lectureUncheckedCreateWithoutTracking_historyInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    is_paid: boolean
    landing_url?: string | null
    name: string
    franchise_id?: string | null
    teacher_id?: string | null
    tracking?: trackingUncheckedCreateNestedManyWithoutLectureInput
  }

  export type lectureCreateOrConnectWithoutTracking_historyInput = {
    where: lectureWhereUniqueInput
    create: XOR<lectureCreateWithoutTracking_historyInput, lectureUncheckedCreateWithoutTracking_historyInput>
  }

  export type franchiseUpsertWithoutTracking_historyInput = {
    update: XOR<franchiseUpdateWithoutTracking_historyInput, franchiseUncheckedUpdateWithoutTracking_historyInput>
    create: XOR<franchiseCreateWithoutTracking_historyInput, franchiseUncheckedCreateWithoutTracking_historyInput>
    where?: franchiseWhereInput
  }

  export type franchiseUpdateToOneWithWhereWithoutTracking_historyInput = {
    where?: franchiseWhereInput
    data: XOR<franchiseUpdateWithoutTracking_historyInput, franchiseUncheckedUpdateWithoutTracking_historyInput>
  }

  export type franchiseUpdateWithoutTracking_historyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUpdateManyWithoutFranchiseNestedInput
    upload_file?: upload_fileUpdateOneWithoutFranchiseNestedInput
    lecture?: lectureUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUpdateManyWithoutFranchiseNestedInput
    member?: memberUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUpdateManyWithoutFranchiseNestedInput
  }

  export type franchiseUncheckedUpdateWithoutTracking_historyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    logo_img?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUncheckedUpdateManyWithoutFranchiseNestedInput
    lecture?: lectureUncheckedUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUncheckedUpdateManyWithoutFranchiseNestedInput
    member?: memberUncheckedUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUncheckedUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type memberUpsertWithoutTracking_historyInput = {
    update: XOR<memberUpdateWithoutTracking_historyInput, memberUncheckedUpdateWithoutTracking_historyInput>
    create: XOR<memberCreateWithoutTracking_historyInput, memberUncheckedCreateWithoutTracking_historyInput>
    where?: memberWhereInput
  }

  export type memberUpdateToOneWithWhereWithoutTracking_historyInput = {
    where?: memberWhereInput
    data: XOR<memberUpdateWithoutTracking_historyInput, memberUncheckedUpdateWithoutTracking_historyInput>
  }

  export type memberUpdateWithoutTracking_historyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    billing_phone?: NullableStringFieldUpdateOperationsInput | string | null
    first_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise?: franchiseUpdateOneWithoutMemberNestedInput
  }

  export type memberUncheckedUpdateWithoutTracking_historyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    billing_phone?: NullableStringFieldUpdateOperationsInput | string | null
    first_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type mediumUpsertWithoutTracking_historyInput = {
    update: XOR<mediumUpdateWithoutTracking_historyInput, mediumUncheckedUpdateWithoutTracking_historyInput>
    create: XOR<mediumCreateWithoutTracking_historyInput, mediumUncheckedCreateWithoutTracking_historyInput>
    where?: mediumWhereInput
  }

  export type mediumUpdateToOneWithWhereWithoutTracking_historyInput = {
    where?: mediumWhereInput
    data: XOR<mediumUpdateWithoutTracking_historyInput, mediumUncheckedUpdateWithoutTracking_historyInput>
  }

  export type mediumUpdateWithoutTracking_historyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise?: franchiseUpdateOneWithoutMediumNestedInput
    tracking?: trackingUpdateManyWithoutMediumNestedInput
  }

  export type mediumUncheckedUpdateWithoutTracking_historyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    tracking?: trackingUncheckedUpdateManyWithoutMediumNestedInput
  }

  export type merchantUpsertWithoutTracking_historyInput = {
    update: XOR<merchantUpdateWithoutTracking_historyInput, merchantUncheckedUpdateWithoutTracking_historyInput>
    create: XOR<merchantCreateWithoutTracking_historyInput, merchantUncheckedCreateWithoutTracking_historyInput>
    where?: merchantWhereInput
  }

  export type merchantUpdateToOneWithWhereWithoutTracking_historyInput = {
    where?: merchantWhereInput
    data: XOR<merchantUpdateWithoutTracking_historyInput, merchantUncheckedUpdateWithoutTracking_historyInput>
  }

  export type merchantUpdateWithoutTracking_historyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise?: franchiseUpdateOneWithoutMerchantNestedInput
    tracking?: trackingUpdateManyWithoutMerchantNestedInput
  }

  export type merchantUncheckedUpdateWithoutTracking_historyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    tracking?: trackingUncheckedUpdateManyWithoutMerchantNestedInput
  }

  export type lectureUpsertWithoutTracking_historyInput = {
    update: XOR<lectureUpdateWithoutTracking_historyInput, lectureUncheckedUpdateWithoutTracking_historyInput>
    create: XOR<lectureCreateWithoutTracking_historyInput, lectureUncheckedCreateWithoutTracking_historyInput>
    where?: lectureWhereInput
  }

  export type lectureUpdateToOneWithWhereWithoutTracking_historyInput = {
    where?: lectureWhereInput
    data: XOR<lectureUpdateWithoutTracking_historyInput, lectureUncheckedUpdateWithoutTracking_historyInput>
  }

  export type lectureUpdateWithoutTracking_historyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    is_paid?: BoolFieldUpdateOperationsInput | boolean
    landing_url?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    teacher?: teacherUpdateOneWithoutLectureNestedInput
    franchise?: franchiseUpdateOneWithoutLectureNestedInput
    tracking?: trackingUpdateManyWithoutLectureNestedInput
  }

  export type lectureUncheckedUpdateWithoutTracking_historyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    is_paid?: BoolFieldUpdateOperationsInput | boolean
    landing_url?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    teacher_id?: NullableStringFieldUpdateOperationsInput | string | null
    tracking?: trackingUncheckedUpdateManyWithoutLectureNestedInput
  }

  export type franchiseCreateWithoutUpload_fileInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    customer?: customerCreateNestedManyWithoutFranchiseInput
    lecture?: lectureCreateNestedManyWithoutFranchiseInput
    medium?: mediumCreateNestedManyWithoutFranchiseInput
    member?: memberCreateNestedManyWithoutFranchiseInput
    merchant?: merchantCreateNestedManyWithoutFranchiseInput
    teacher?: teacherCreateNestedManyWithoutFranchiseInput
    tracking?: trackingCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseUncheckedCreateWithoutUpload_fileInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
    customer?: customerUncheckedCreateNestedManyWithoutFranchiseInput
    lecture?: lectureUncheckedCreateNestedManyWithoutFranchiseInput
    medium?: mediumUncheckedCreateNestedManyWithoutFranchiseInput
    member?: memberUncheckedCreateNestedManyWithoutFranchiseInput
    merchant?: merchantUncheckedCreateNestedManyWithoutFranchiseInput
    teacher?: teacherUncheckedCreateNestedManyWithoutFranchiseInput
    tracking?: trackingUncheckedCreateNestedManyWithoutFranchiseInput
    tracking_history?: tracking_historyUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type franchiseCreateOrConnectWithoutUpload_fileInput = {
    where: franchiseWhereUniqueInput
    create: XOR<franchiseCreateWithoutUpload_fileInput, franchiseUncheckedCreateWithoutUpload_fileInput>
  }

  export type franchiseCreateManyUpload_fileInputEnvelope = {
    data: franchiseCreateManyUpload_fileInput | franchiseCreateManyUpload_fileInput[]
    skipDuplicates?: boolean
  }

  export type franchiseUpsertWithWhereUniqueWithoutUpload_fileInput = {
    where: franchiseWhereUniqueInput
    update: XOR<franchiseUpdateWithoutUpload_fileInput, franchiseUncheckedUpdateWithoutUpload_fileInput>
    create: XOR<franchiseCreateWithoutUpload_fileInput, franchiseUncheckedCreateWithoutUpload_fileInput>
  }

  export type franchiseUpdateWithWhereUniqueWithoutUpload_fileInput = {
    where: franchiseWhereUniqueInput
    data: XOR<franchiseUpdateWithoutUpload_fileInput, franchiseUncheckedUpdateWithoutUpload_fileInput>
  }

  export type franchiseUpdateManyWithWhereWithoutUpload_fileInput = {
    where: franchiseScalarWhereInput
    data: XOR<franchiseUpdateManyMutationInput, franchiseUncheckedUpdateManyWithoutUpload_fileInput>
  }

  export type franchiseScalarWhereInput = {
    AND?: franchiseScalarWhereInput | franchiseScalarWhereInput[]
    OR?: franchiseScalarWhereInput[]
    NOT?: franchiseScalarWhereInput | franchiseScalarWhereInput[]
    id?: StringFilter<"franchise"> | string
    created_at?: DateTimeFilter<"franchise"> | Date | string
    created_by?: StringFilter<"franchise"> | string
    updated_at?: DateTimeNullableFilter<"franchise"> | Date | string | null
    updated_by?: StringNullableFilter<"franchise"> | string | null
    company_name?: StringNullableFilter<"franchise"> | string | null
    logo_img?: StringNullableFilter<"franchise"> | string | null
  }

  export type customer_permissionCreateManyCustomerInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
  }

  export type customer_permissionUpdateWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    customer_resource_permission?: customer_resource_permissionUpdateManyWithoutCustomer_permissionNestedInput
  }

  export type customer_permissionUncheckedUpdateWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    customer_resource_permission?: customer_resource_permissionUncheckedUpdateManyWithoutCustomer_permissionNestedInput
  }

  export type customer_permissionUncheckedUpdateManyWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type customer_resource_permissionCreateManyCustomer_permissionInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    resource_id: string
    resource_type: $Enums.customer_resource_permission_resource_type
  }

  export type customer_resource_permissionUpdateWithoutCustomer_permissionInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    resource_id?: StringFieldUpdateOperationsInput | string
    resource_type?: Enumcustomer_resource_permission_resource_typeFieldUpdateOperationsInput | $Enums.customer_resource_permission_resource_type
  }

  export type customer_resource_permissionUncheckedUpdateWithoutCustomer_permissionInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    resource_id?: StringFieldUpdateOperationsInput | string
    resource_type?: Enumcustomer_resource_permission_resource_typeFieldUpdateOperationsInput | $Enums.customer_resource_permission_resource_type
  }

  export type customer_resource_permissionUncheckedUpdateManyWithoutCustomer_permissionInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    resource_id?: StringFieldUpdateOperationsInput | string
    resource_type?: Enumcustomer_resource_permission_resource_typeFieldUpdateOperationsInput | $Enums.customer_resource_permission_resource_type
  }

  export type customerCreateManyFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    login_id: string
    login_pw?: string | null
    name?: string | null
    role?: string | null
    tel_no?: string | null
  }

  export type lectureCreateManyFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    is_paid: boolean
    landing_url?: string | null
    name: string
    teacher_id?: string | null
  }

  export type mediumCreateManyFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
  }

  export type memberCreateManyFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    billing_phone?: string | null
    first_name?: string | null
  }

  export type merchantCreateManyFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
  }

  export type teacherCreateManyFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    name: string
  }

  export type trackingCreateManyFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    ad_cost: bigint | number
    parameter_name: string
    lecture_id: string
    medium_id: string
    merchant_id: string
    published_at?: Date | string | null
  }

  export type tracking_historyCreateManyFranchiseInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    lecture_id: string
    medium_id?: string | null
    member_id: string
    merchant_id?: string | null
  }

  export type customerUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    login_id?: StringFieldUpdateOperationsInput | string
    login_pw?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    tel_no?: NullableStringFieldUpdateOperationsInput | string | null
    customer_permission?: customer_permissionUpdateManyWithoutCustomerNestedInput
  }

  export type customerUncheckedUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    login_id?: StringFieldUpdateOperationsInput | string
    login_pw?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    tel_no?: NullableStringFieldUpdateOperationsInput | string | null
    customer_permission?: customer_permissionUncheckedUpdateManyWithoutCustomerNestedInput
  }

  export type customerUncheckedUpdateManyWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    login_id?: StringFieldUpdateOperationsInput | string
    login_pw?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    tel_no?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type lectureUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    is_paid?: BoolFieldUpdateOperationsInput | boolean
    landing_url?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    teacher?: teacherUpdateOneWithoutLectureNestedInput
    tracking?: trackingUpdateManyWithoutLectureNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutLectureNestedInput
  }

  export type lectureUncheckedUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    is_paid?: BoolFieldUpdateOperationsInput | boolean
    landing_url?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    teacher_id?: NullableStringFieldUpdateOperationsInput | string | null
    tracking?: trackingUncheckedUpdateManyWithoutLectureNestedInput
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutLectureNestedInput
  }

  export type lectureUncheckedUpdateManyWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    is_paid?: BoolFieldUpdateOperationsInput | boolean
    landing_url?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    teacher_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type mediumUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    tracking?: trackingUpdateManyWithoutMediumNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutMediumNestedInput
  }

  export type mediumUncheckedUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    tracking?: trackingUncheckedUpdateManyWithoutMediumNestedInput
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutMediumNestedInput
  }

  export type mediumUncheckedUpdateManyWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
  }

  export type memberUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    billing_phone?: NullableStringFieldUpdateOperationsInput | string | null
    first_name?: NullableStringFieldUpdateOperationsInput | string | null
    tracking_history?: tracking_historyUpdateManyWithoutMemberNestedInput
  }

  export type memberUncheckedUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    billing_phone?: NullableStringFieldUpdateOperationsInput | string | null
    first_name?: NullableStringFieldUpdateOperationsInput | string | null
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutMemberNestedInput
  }

  export type memberUncheckedUpdateManyWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    billing_phone?: NullableStringFieldUpdateOperationsInput | string | null
    first_name?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type merchantUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    tracking?: trackingUpdateManyWithoutMerchantNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutMerchantNestedInput
  }

  export type merchantUncheckedUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    tracking?: trackingUncheckedUpdateManyWithoutMerchantNestedInput
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutMerchantNestedInput
  }

  export type merchantUncheckedUpdateManyWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
  }

  export type teacherUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    lecture?: lectureUpdateManyWithoutTeacherNestedInput
  }

  export type teacherUncheckedUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    lecture?: lectureUncheckedUpdateManyWithoutTeacherNestedInput
  }

  export type teacherUncheckedUpdateManyWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
  }

  export type trackingUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    ad_cost?: BigIntFieldUpdateOperationsInput | bigint | number
    parameter_name?: StringFieldUpdateOperationsInput | string
    published_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lecture?: lectureUpdateOneRequiredWithoutTrackingNestedInput
    medium?: mediumUpdateOneRequiredWithoutTrackingNestedInput
    merchant?: merchantUpdateOneRequiredWithoutTrackingNestedInput
  }

  export type trackingUncheckedUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    ad_cost?: BigIntFieldUpdateOperationsInput | bigint | number
    parameter_name?: StringFieldUpdateOperationsInput | string
    lecture_id?: StringFieldUpdateOperationsInput | string
    medium_id?: StringFieldUpdateOperationsInput | string
    merchant_id?: StringFieldUpdateOperationsInput | string
    published_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type trackingUncheckedUpdateManyWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    ad_cost?: BigIntFieldUpdateOperationsInput | bigint | number
    parameter_name?: StringFieldUpdateOperationsInput | string
    lecture_id?: StringFieldUpdateOperationsInput | string
    medium_id?: StringFieldUpdateOperationsInput | string
    merchant_id?: StringFieldUpdateOperationsInput | string
    published_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type tracking_historyUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    member?: memberUpdateOneRequiredWithoutTracking_historyNestedInput
    medium?: mediumUpdateOneWithoutTracking_historyNestedInput
    merchant?: merchantUpdateOneWithoutTracking_historyNestedInput
    lecture?: lectureUpdateOneRequiredWithoutTracking_historyNestedInput
  }

  export type tracking_historyUncheckedUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    lecture_id?: StringFieldUpdateOperationsInput | string
    medium_id?: NullableStringFieldUpdateOperationsInput | string | null
    member_id?: StringFieldUpdateOperationsInput | string
    merchant_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type tracking_historyUncheckedUpdateManyWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    lecture_id?: StringFieldUpdateOperationsInput | string
    medium_id?: NullableStringFieldUpdateOperationsInput | string | null
    member_id?: StringFieldUpdateOperationsInput | string
    merchant_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type trackingCreateManyLectureInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    ad_cost: bigint | number
    parameter_name: string
    franchise_id?: string | null
    medium_id: string
    merchant_id: string
    published_at?: Date | string | null
  }

  export type tracking_historyCreateManyLectureInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    franchise_id?: string | null
    medium_id?: string | null
    member_id: string
    merchant_id?: string | null
  }

  export type trackingUpdateWithoutLectureInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    ad_cost?: BigIntFieldUpdateOperationsInput | bigint | number
    parameter_name?: StringFieldUpdateOperationsInput | string
    published_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    franchise?: franchiseUpdateOneWithoutTrackingNestedInput
    medium?: mediumUpdateOneRequiredWithoutTrackingNestedInput
    merchant?: merchantUpdateOneRequiredWithoutTrackingNestedInput
  }

  export type trackingUncheckedUpdateWithoutLectureInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    ad_cost?: BigIntFieldUpdateOperationsInput | bigint | number
    parameter_name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    medium_id?: StringFieldUpdateOperationsInput | string
    merchant_id?: StringFieldUpdateOperationsInput | string
    published_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type trackingUncheckedUpdateManyWithoutLectureInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    ad_cost?: BigIntFieldUpdateOperationsInput | bigint | number
    parameter_name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    medium_id?: StringFieldUpdateOperationsInput | string
    merchant_id?: StringFieldUpdateOperationsInput | string
    published_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type tracking_historyUpdateWithoutLectureInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise?: franchiseUpdateOneWithoutTracking_historyNestedInput
    member?: memberUpdateOneRequiredWithoutTracking_historyNestedInput
    medium?: mediumUpdateOneWithoutTracking_historyNestedInput
    merchant?: merchantUpdateOneWithoutTracking_historyNestedInput
  }

  export type tracking_historyUncheckedUpdateWithoutLectureInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    medium_id?: NullableStringFieldUpdateOperationsInput | string | null
    member_id?: StringFieldUpdateOperationsInput | string
    merchant_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type tracking_historyUncheckedUpdateManyWithoutLectureInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    medium_id?: NullableStringFieldUpdateOperationsInput | string | null
    member_id?: StringFieldUpdateOperationsInput | string
    merchant_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type trackingCreateManyMediumInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    ad_cost: bigint | number
    parameter_name: string
    franchise_id?: string | null
    lecture_id: string
    merchant_id: string
    published_at?: Date | string | null
  }

  export type tracking_historyCreateManyMediumInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    franchise_id?: string | null
    lecture_id: string
    member_id: string
    merchant_id?: string | null
  }

  export type trackingUpdateWithoutMediumInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    ad_cost?: BigIntFieldUpdateOperationsInput | bigint | number
    parameter_name?: StringFieldUpdateOperationsInput | string
    published_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    franchise?: franchiseUpdateOneWithoutTrackingNestedInput
    lecture?: lectureUpdateOneRequiredWithoutTrackingNestedInput
    merchant?: merchantUpdateOneRequiredWithoutTrackingNestedInput
  }

  export type trackingUncheckedUpdateWithoutMediumInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    ad_cost?: BigIntFieldUpdateOperationsInput | bigint | number
    parameter_name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    lecture_id?: StringFieldUpdateOperationsInput | string
    merchant_id?: StringFieldUpdateOperationsInput | string
    published_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type trackingUncheckedUpdateManyWithoutMediumInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    ad_cost?: BigIntFieldUpdateOperationsInput | bigint | number
    parameter_name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    lecture_id?: StringFieldUpdateOperationsInput | string
    merchant_id?: StringFieldUpdateOperationsInput | string
    published_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type tracking_historyUpdateWithoutMediumInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise?: franchiseUpdateOneWithoutTracking_historyNestedInput
    member?: memberUpdateOneRequiredWithoutTracking_historyNestedInput
    merchant?: merchantUpdateOneWithoutTracking_historyNestedInput
    lecture?: lectureUpdateOneRequiredWithoutTracking_historyNestedInput
  }

  export type tracking_historyUncheckedUpdateWithoutMediumInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    lecture_id?: StringFieldUpdateOperationsInput | string
    member_id?: StringFieldUpdateOperationsInput | string
    merchant_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type tracking_historyUncheckedUpdateManyWithoutMediumInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    lecture_id?: StringFieldUpdateOperationsInput | string
    member_id?: StringFieldUpdateOperationsInput | string
    merchant_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type tracking_historyCreateManyMemberInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    franchise_id?: string | null
    lecture_id: string
    medium_id?: string | null
    merchant_id?: string | null
  }

  export type tracking_historyUpdateWithoutMemberInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise?: franchiseUpdateOneWithoutTracking_historyNestedInput
    medium?: mediumUpdateOneWithoutTracking_historyNestedInput
    merchant?: merchantUpdateOneWithoutTracking_historyNestedInput
    lecture?: lectureUpdateOneRequiredWithoutTracking_historyNestedInput
  }

  export type tracking_historyUncheckedUpdateWithoutMemberInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    lecture_id?: StringFieldUpdateOperationsInput | string
    medium_id?: NullableStringFieldUpdateOperationsInput | string | null
    merchant_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type tracking_historyUncheckedUpdateManyWithoutMemberInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    lecture_id?: StringFieldUpdateOperationsInput | string
    medium_id?: NullableStringFieldUpdateOperationsInput | string | null
    merchant_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type trackingCreateManyMerchantInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    ad_cost: bigint | number
    parameter_name: string
    franchise_id?: string | null
    lecture_id: string
    medium_id: string
    published_at?: Date | string | null
  }

  export type tracking_historyCreateManyMerchantInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    inflow_url?: string | null
    ip?: string | null
    parameter_name?: string | null
    franchise_id?: string | null
    lecture_id: string
    medium_id?: string | null
    member_id: string
  }

  export type trackingUpdateWithoutMerchantInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    ad_cost?: BigIntFieldUpdateOperationsInput | bigint | number
    parameter_name?: StringFieldUpdateOperationsInput | string
    published_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    franchise?: franchiseUpdateOneWithoutTrackingNestedInput
    lecture?: lectureUpdateOneRequiredWithoutTrackingNestedInput
    medium?: mediumUpdateOneRequiredWithoutTrackingNestedInput
  }

  export type trackingUncheckedUpdateWithoutMerchantInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    ad_cost?: BigIntFieldUpdateOperationsInput | bigint | number
    parameter_name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    lecture_id?: StringFieldUpdateOperationsInput | string
    medium_id?: StringFieldUpdateOperationsInput | string
    published_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type trackingUncheckedUpdateManyWithoutMerchantInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    ad_cost?: BigIntFieldUpdateOperationsInput | bigint | number
    parameter_name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    lecture_id?: StringFieldUpdateOperationsInput | string
    medium_id?: StringFieldUpdateOperationsInput | string
    published_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type tracking_historyUpdateWithoutMerchantInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise?: franchiseUpdateOneWithoutTracking_historyNestedInput
    member?: memberUpdateOneRequiredWithoutTracking_historyNestedInput
    medium?: mediumUpdateOneWithoutTracking_historyNestedInput
    lecture?: lectureUpdateOneRequiredWithoutTracking_historyNestedInput
  }

  export type tracking_historyUncheckedUpdateWithoutMerchantInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    lecture_id?: StringFieldUpdateOperationsInput | string
    medium_id?: NullableStringFieldUpdateOperationsInput | string | null
    member_id?: StringFieldUpdateOperationsInput | string
  }

  export type tracking_historyUncheckedUpdateManyWithoutMerchantInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    inflow_url?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    parameter_name?: NullableStringFieldUpdateOperationsInput | string | null
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    lecture_id?: StringFieldUpdateOperationsInput | string
    medium_id?: NullableStringFieldUpdateOperationsInput | string | null
    member_id?: StringFieldUpdateOperationsInput | string
  }

  export type lectureCreateManyTeacherInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    is_paid: boolean
    landing_url?: string | null
    name: string
    franchise_id?: string | null
  }

  export type lectureUpdateWithoutTeacherInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    is_paid?: BoolFieldUpdateOperationsInput | boolean
    landing_url?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise?: franchiseUpdateOneWithoutLectureNestedInput
    tracking?: trackingUpdateManyWithoutLectureNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutLectureNestedInput
  }

  export type lectureUncheckedUpdateWithoutTeacherInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    is_paid?: BoolFieldUpdateOperationsInput | boolean
    landing_url?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
    tracking?: trackingUncheckedUpdateManyWithoutLectureNestedInput
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutLectureNestedInput
  }

  export type lectureUncheckedUpdateManyWithoutTeacherInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    is_paid?: BoolFieldUpdateOperationsInput | boolean
    landing_url?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    franchise_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type franchiseCreateManyUpload_fileInput = {
    id: string
    created_at: Date | string
    created_by: string
    updated_at?: Date | string | null
    updated_by?: string | null
    company_name?: string | null
  }

  export type franchiseUpdateWithoutUpload_fileInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUpdateManyWithoutFranchiseNestedInput
    lecture?: lectureUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUpdateManyWithoutFranchiseNestedInput
    member?: memberUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUpdateManyWithoutFranchiseNestedInput
  }

  export type franchiseUncheckedUpdateWithoutUpload_fileInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
    customer?: customerUncheckedUpdateManyWithoutFranchiseNestedInput
    lecture?: lectureUncheckedUpdateManyWithoutFranchiseNestedInput
    medium?: mediumUncheckedUpdateManyWithoutFranchiseNestedInput
    member?: memberUncheckedUpdateManyWithoutFranchiseNestedInput
    merchant?: merchantUncheckedUpdateManyWithoutFranchiseNestedInput
    teacher?: teacherUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking?: trackingUncheckedUpdateManyWithoutFranchiseNestedInput
    tracking_history?: tracking_historyUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type franchiseUncheckedUpdateManyWithoutUpload_fileInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: StringFieldUpdateOperationsInput | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    company_name?: NullableStringFieldUpdateOperationsInput | string | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}