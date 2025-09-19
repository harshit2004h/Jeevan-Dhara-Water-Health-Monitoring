
/**
 * Client
**/

import * as runtime from '@prisma/client/runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Location
 * 
 */
export type Location = $Result.DefaultSelection<Prisma.$LocationPayload>
/**
 * Model HealthReport
 * 
 */
export type HealthReport = $Result.DefaultSelection<Prisma.$HealthReportPayload>
/**
 * Model WaterQualityReport
 * 
 */
export type WaterQualityReport = $Result.DefaultSelection<Prisma.$WaterQualityReportPayload>
/**
 * Model LocationCluster
 * 
 */
export type LocationCluster = $Result.DefaultSelection<Prisma.$LocationClusterPayload>
/**
 * Model Alert
 * 
 */
export type Alert = $Result.DefaultSelection<Prisma.$AlertPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Role: {
  VOLUNTEER: 'VOLUNTEER',
  COMMUNITY_USER: 'COMMUNITY_USER',
  HEALTH_OFFICIAL: 'HEALTH_OFFICIAL',
  ADMIN: 'ADMIN'
};

export type Role = (typeof Role)[keyof typeof Role]


export const Disease: {
  CHOLERA: 'CHOLERA',
  DYSENTERY: 'DYSENTERY',
  TYPHOID: 'TYPHOID',
  HEPATITIS_A: 'HEPATITIS_A',
  GIARDIASIS: 'GIARDIASIS',
  CRYPTOSPORIDIOSIS: 'CRYPTOSPORIDIOSIS',
  OTHER: 'OTHER'
};

export type Disease = (typeof Disease)[keyof typeof Disease]


export const Severity: {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  CRITICAL: 'CRITICAL'
};

export type Severity = (typeof Severity)[keyof typeof Severity]

}

export type Role = $Enums.Role

export const Role: typeof $Enums.Role

export type Disease = $Enums.Disease

export const Disease: typeof $Enums.Disease

export type Severity = $Enums.Severity

export const Severity: typeof $Enums.Severity

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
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
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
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
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.location`: Exposes CRUD operations for the **Location** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Locations
    * const locations = await prisma.location.findMany()
    * ```
    */
  get location(): Prisma.LocationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.healthReport`: Exposes CRUD operations for the **HealthReport** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more HealthReports
    * const healthReports = await prisma.healthReport.findMany()
    * ```
    */
  get healthReport(): Prisma.HealthReportDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.waterQualityReport`: Exposes CRUD operations for the **WaterQualityReport** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WaterQualityReports
    * const waterQualityReports = await prisma.waterQualityReport.findMany()
    * ```
    */
  get waterQualityReport(): Prisma.WaterQualityReportDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.locationCluster`: Exposes CRUD operations for the **LocationCluster** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LocationClusters
    * const locationClusters = await prisma.locationCluster.findMany()
    * ```
    */
  get locationCluster(): Prisma.LocationClusterDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.alert`: Exposes CRUD operations for the **Alert** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Alerts
    * const alerts = await prisma.alert.findMany()
    * ```
    */
  get alert(): Prisma.AlertDelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 6.16.2
   * Query Engine version: 1c57fdcd7e44b29b9313256c76699e91c3ac3c43
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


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
    User: 'User',
    Location: 'Location',
    HealthReport: 'HealthReport',
    WaterQualityReport: 'WaterQualityReport',
    LocationCluster: 'LocationCluster',
    Alert: 'Alert'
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
      modelProps: "user" | "location" | "healthReport" | "waterQualityReport" | "locationCluster" | "alert"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Location: {
        payload: Prisma.$LocationPayload<ExtArgs>
        fields: Prisma.LocationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LocationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LocationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload>
          }
          findFirst: {
            args: Prisma.LocationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LocationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload>
          }
          findMany: {
            args: Prisma.LocationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload>[]
          }
          delete: {
            args: Prisma.LocationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload>
          }
          update: {
            args: Prisma.LocationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload>
          }
          deleteMany: {
            args: Prisma.LocationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LocationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LocationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload>[]
          }
          aggregate: {
            args: Prisma.LocationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLocation>
          }
          groupBy: {
            args: Prisma.LocationGroupByArgs<ExtArgs>
            result: $Utils.Optional<LocationGroupByOutputType>[]
          }
          count: {
            args: Prisma.LocationCountArgs<ExtArgs>
            result: $Utils.Optional<LocationCountAggregateOutputType> | number
          }
        }
      }
      HealthReport: {
        payload: Prisma.$HealthReportPayload<ExtArgs>
        fields: Prisma.HealthReportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.HealthReportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.HealthReportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportPayload>
          }
          findFirst: {
            args: Prisma.HealthReportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.HealthReportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportPayload>
          }
          findMany: {
            args: Prisma.HealthReportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportPayload>[]
          }
          create: {
            args: Prisma.HealthReportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportPayload>
          }
          createMany: {
            args: Prisma.HealthReportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.HealthReportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportPayload>[]
          }
          delete: {
            args: Prisma.HealthReportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportPayload>
          }
          update: {
            args: Prisma.HealthReportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportPayload>
          }
          deleteMany: {
            args: Prisma.HealthReportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.HealthReportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.HealthReportUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportPayload>[]
          }
          upsert: {
            args: Prisma.HealthReportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportPayload>
          }
          aggregate: {
            args: Prisma.HealthReportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHealthReport>
          }
          groupBy: {
            args: Prisma.HealthReportGroupByArgs<ExtArgs>
            result: $Utils.Optional<HealthReportGroupByOutputType>[]
          }
          count: {
            args: Prisma.HealthReportCountArgs<ExtArgs>
            result: $Utils.Optional<HealthReportCountAggregateOutputType> | number
          }
        }
      }
      WaterQualityReport: {
        payload: Prisma.$WaterQualityReportPayload<ExtArgs>
        fields: Prisma.WaterQualityReportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WaterQualityReportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterQualityReportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WaterQualityReportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterQualityReportPayload>
          }
          findFirst: {
            args: Prisma.WaterQualityReportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterQualityReportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WaterQualityReportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterQualityReportPayload>
          }
          findMany: {
            args: Prisma.WaterQualityReportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterQualityReportPayload>[]
          }
          create: {
            args: Prisma.WaterQualityReportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterQualityReportPayload>
          }
          createMany: {
            args: Prisma.WaterQualityReportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WaterQualityReportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterQualityReportPayload>[]
          }
          delete: {
            args: Prisma.WaterQualityReportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterQualityReportPayload>
          }
          update: {
            args: Prisma.WaterQualityReportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterQualityReportPayload>
          }
          deleteMany: {
            args: Prisma.WaterQualityReportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WaterQualityReportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WaterQualityReportUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterQualityReportPayload>[]
          }
          upsert: {
            args: Prisma.WaterQualityReportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterQualityReportPayload>
          }
          aggregate: {
            args: Prisma.WaterQualityReportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWaterQualityReport>
          }
          groupBy: {
            args: Prisma.WaterQualityReportGroupByArgs<ExtArgs>
            result: $Utils.Optional<WaterQualityReportGroupByOutputType>[]
          }
          count: {
            args: Prisma.WaterQualityReportCountArgs<ExtArgs>
            result: $Utils.Optional<WaterQualityReportCountAggregateOutputType> | number
          }
        }
      }
      LocationCluster: {
        payload: Prisma.$LocationClusterPayload<ExtArgs>
        fields: Prisma.LocationClusterFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LocationClusterFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationClusterPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LocationClusterFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationClusterPayload>
          }
          findFirst: {
            args: Prisma.LocationClusterFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationClusterPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LocationClusterFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationClusterPayload>
          }
          findMany: {
            args: Prisma.LocationClusterFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationClusterPayload>[]
          }
          create: {
            args: Prisma.LocationClusterCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationClusterPayload>
          }
          createMany: {
            args: Prisma.LocationClusterCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LocationClusterCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationClusterPayload>[]
          }
          delete: {
            args: Prisma.LocationClusterDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationClusterPayload>
          }
          update: {
            args: Prisma.LocationClusterUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationClusterPayload>
          }
          deleteMany: {
            args: Prisma.LocationClusterDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LocationClusterUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LocationClusterUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationClusterPayload>[]
          }
          upsert: {
            args: Prisma.LocationClusterUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationClusterPayload>
          }
          aggregate: {
            args: Prisma.LocationClusterAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLocationCluster>
          }
          groupBy: {
            args: Prisma.LocationClusterGroupByArgs<ExtArgs>
            result: $Utils.Optional<LocationClusterGroupByOutputType>[]
          }
          count: {
            args: Prisma.LocationClusterCountArgs<ExtArgs>
            result: $Utils.Optional<LocationClusterCountAggregateOutputType> | number
          }
        }
      }
      Alert: {
        payload: Prisma.$AlertPayload<ExtArgs>
        fields: Prisma.AlertFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AlertFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AlertFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          findFirst: {
            args: Prisma.AlertFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AlertFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          findMany: {
            args: Prisma.AlertFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>[]
          }
          create: {
            args: Prisma.AlertCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          createMany: {
            args: Prisma.AlertCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AlertCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>[]
          }
          delete: {
            args: Prisma.AlertDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          update: {
            args: Prisma.AlertUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          deleteMany: {
            args: Prisma.AlertDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AlertUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AlertUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>[]
          }
          upsert: {
            args: Prisma.AlertUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          aggregate: {
            args: Prisma.AlertAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAlert>
          }
          groupBy: {
            args: Prisma.AlertGroupByArgs<ExtArgs>
            result: $Utils.Optional<AlertGroupByOutputType>[]
          }
          count: {
            args: Prisma.AlertCountArgs<ExtArgs>
            result: $Utils.Optional<AlertCountAggregateOutputType> | number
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
    user?: UserOmit
    location?: LocationOmit
    healthReport?: HealthReportOmit
    waterQualityReport?: WaterQualityReportOmit
    locationCluster?: LocationClusterOmit
    alert?: AlertOmit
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
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    reports: number
    waterReports: number
    alerts: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    reports?: boolean | UserCountOutputTypeCountReportsArgs
    waterReports?: boolean | UserCountOutputTypeCountWaterReportsArgs
    alerts?: boolean | UserCountOutputTypeCountAlertsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthReportWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountWaterReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WaterQualityReportWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAlertsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AlertWhereInput
  }


  /**
   * Count Type LocationCountOutputType
   */

  export type LocationCountOutputType = {
    HealthReport: number
    User: number
    WaterQualityReport: number
  }

  export type LocationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    HealthReport?: boolean | LocationCountOutputTypeCountHealthReportArgs
    User?: boolean | LocationCountOutputTypeCountUserArgs
    WaterQualityReport?: boolean | LocationCountOutputTypeCountWaterQualityReportArgs
  }

  // Custom InputTypes
  /**
   * LocationCountOutputType without action
   */
  export type LocationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationCountOutputType
     */
    select?: LocationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * LocationCountOutputType without action
   */
  export type LocationCountOutputTypeCountHealthReportArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthReportWhereInput
  }

  /**
   * LocationCountOutputType without action
   */
  export type LocationCountOutputTypeCountUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }

  /**
   * LocationCountOutputType without action
   */
  export type LocationCountOutputTypeCountWaterQualityReportArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WaterQualityReportWhereInput
  }


  /**
   * Count Type LocationClusterCountOutputType
   */

  export type LocationClusterCountOutputType = {
    locations: number
    alerts: number
  }

  export type LocationClusterCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    locations?: boolean | LocationClusterCountOutputTypeCountLocationsArgs
    alerts?: boolean | LocationClusterCountOutputTypeCountAlertsArgs
  }

  // Custom InputTypes
  /**
   * LocationClusterCountOutputType without action
   */
  export type LocationClusterCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationClusterCountOutputType
     */
    select?: LocationClusterCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * LocationClusterCountOutputType without action
   */
  export type LocationClusterCountOutputTypeCountLocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LocationWhereInput
  }

  /**
   * LocationClusterCountOutputType without action
   */
  export type LocationClusterCountOutputTypeCountAlertsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AlertWhereInput
  }


  /**
   * Count Type AlertCountOutputType
   */

  export type AlertCountOutputType = {
    notifiedUsers: number
  }

  export type AlertCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    notifiedUsers?: boolean | AlertCountOutputTypeCountNotifiedUsersArgs
  }

  // Custom InputTypes
  /**
   * AlertCountOutputType without action
   */
  export type AlertCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AlertCountOutputType
     */
    select?: AlertCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AlertCountOutputType without action
   */
  export type AlertCountOutputTypeCountNotifiedUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
    age: number | null
    locationId: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
    age: number | null
    locationId: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    userCognitoId: string | null
    name: string | null
    email: string | null
    role: $Enums.Role | null
    phone: string | null
    abhaId: string | null
    age: number | null
    locationId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    userCognitoId: string | null
    name: string | null
    email: string | null
    role: $Enums.Role | null
    phone: string | null
    abhaId: string | null
    age: number | null
    locationId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    userCognitoId: number
    name: number
    email: number
    role: number
    phone: number
    abhaId: number
    age: number
    locationId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
    age?: true
    locationId?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
    age?: true
    locationId?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    userCognitoId?: true
    name?: true
    email?: true
    role?: true
    phone?: true
    abhaId?: true
    age?: true
    locationId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    userCognitoId?: true
    name?: true
    email?: true
    role?: true
    phone?: true
    abhaId?: true
    age?: true
    locationId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    userCognitoId?: true
    name?: true
    email?: true
    role?: true
    phone?: true
    abhaId?: true
    age?: true
    locationId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    userCognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    abhaId: string | null
    age: number
    locationId: number
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userCognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    abhaId?: boolean
    age?: boolean
    locationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    reports?: boolean | User$reportsArgs<ExtArgs>
    waterReports?: boolean | User$waterReportsArgs<ExtArgs>
    location?: boolean | User$locationArgs<ExtArgs>
    alerts?: boolean | User$alertsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userCognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    abhaId?: boolean
    age?: boolean
    locationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | User$locationArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userCognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    abhaId?: boolean
    age?: boolean
    locationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | User$locationArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    userCognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    abhaId?: boolean
    age?: boolean
    locationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userCognitoId" | "name" | "email" | "role" | "phone" | "abhaId" | "age" | "locationId" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    reports?: boolean | User$reportsArgs<ExtArgs>
    waterReports?: boolean | User$waterReportsArgs<ExtArgs>
    location?: boolean | User$locationArgs<ExtArgs>
    alerts?: boolean | User$alertsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | User$locationArgs<ExtArgs>
  }
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | User$locationArgs<ExtArgs>
  }

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      reports: Prisma.$HealthReportPayload<ExtArgs>[]
      waterReports: Prisma.$WaterQualityReportPayload<ExtArgs>[]
      location: Prisma.$LocationPayload<ExtArgs> | null
      alerts: Prisma.$AlertPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userCognitoId: string
      name: string
      email: string
      role: $Enums.Role
      phone: string
      abhaId: string | null
      age: number
      locationId: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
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
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    reports<T extends User$reportsArgs<ExtArgs> = {}>(args?: Subset<T, User$reportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    waterReports<T extends User$waterReportsArgs<ExtArgs> = {}>(args?: Subset<T, User$waterReportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    location<T extends User$locationArgs<ExtArgs> = {}>(args?: Subset<T, User$locationArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    alerts<T extends User$alertsArgs<ExtArgs> = {}>(args?: Subset<T, User$alertsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly userCognitoId: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'Role'>
    readonly phone: FieldRef<"User", 'String'>
    readonly abhaId: FieldRef<"User", 'String'>
    readonly age: FieldRef<"User", 'Int'>
    readonly locationId: FieldRef<"User", 'Int'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.reports
   */
  export type User$reportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReport
     */
    select?: HealthReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReport
     */
    omit?: HealthReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportInclude<ExtArgs> | null
    where?: HealthReportWhereInput
    orderBy?: HealthReportOrderByWithRelationInput | HealthReportOrderByWithRelationInput[]
    cursor?: HealthReportWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HealthReportScalarFieldEnum | HealthReportScalarFieldEnum[]
  }

  /**
   * User.waterReports
   */
  export type User$waterReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterQualityReport
     */
    select?: WaterQualityReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterQualityReport
     */
    omit?: WaterQualityReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterQualityReportInclude<ExtArgs> | null
    where?: WaterQualityReportWhereInput
    orderBy?: WaterQualityReportOrderByWithRelationInput | WaterQualityReportOrderByWithRelationInput[]
    cursor?: WaterQualityReportWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WaterQualityReportScalarFieldEnum | WaterQualityReportScalarFieldEnum[]
  }

  /**
   * User.location
   */
  export type User$locationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    where?: LocationWhereInput
  }

  /**
   * User.alerts
   */
  export type User$alertsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    where?: AlertWhereInput
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    cursor?: AlertWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AlertScalarFieldEnum | AlertScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Location
   */

  export type AggregateLocation = {
    _count: LocationCountAggregateOutputType | null
    _avg: LocationAvgAggregateOutputType | null
    _sum: LocationSumAggregateOutputType | null
    _min: LocationMinAggregateOutputType | null
    _max: LocationMaxAggregateOutputType | null
  }

  export type LocationAvgAggregateOutputType = {
    id: number | null
    clusterId: number | null
  }

  export type LocationSumAggregateOutputType = {
    id: number | null
    clusterId: number | null
  }

  export type LocationMinAggregateOutputType = {
    id: number | null
    address: string | null
    city: string | null
    state: string | null
    country: string | null
    clusterId: number | null
  }

  export type LocationMaxAggregateOutputType = {
    id: number | null
    address: string | null
    city: string | null
    state: string | null
    country: string | null
    clusterId: number | null
  }

  export type LocationCountAggregateOutputType = {
    id: number
    address: number
    city: number
    state: number
    country: number
    clusterId: number
    _all: number
  }


  export type LocationAvgAggregateInputType = {
    id?: true
    clusterId?: true
  }

  export type LocationSumAggregateInputType = {
    id?: true
    clusterId?: true
  }

  export type LocationMinAggregateInputType = {
    id?: true
    address?: true
    city?: true
    state?: true
    country?: true
    clusterId?: true
  }

  export type LocationMaxAggregateInputType = {
    id?: true
    address?: true
    city?: true
    state?: true
    country?: true
    clusterId?: true
  }

  export type LocationCountAggregateInputType = {
    id?: true
    address?: true
    city?: true
    state?: true
    country?: true
    clusterId?: true
    _all?: true
  }

  export type LocationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Location to aggregate.
     */
    where?: LocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Locations to fetch.
     */
    orderBy?: LocationOrderByWithRelationInput | LocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Locations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Locations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Locations
    **/
    _count?: true | LocationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LocationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LocationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LocationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LocationMaxAggregateInputType
  }

  export type GetLocationAggregateType<T extends LocationAggregateArgs> = {
        [P in keyof T & keyof AggregateLocation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLocation[P]>
      : GetScalarType<T[P], AggregateLocation[P]>
  }




  export type LocationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LocationWhereInput
    orderBy?: LocationOrderByWithAggregationInput | LocationOrderByWithAggregationInput[]
    by: LocationScalarFieldEnum[] | LocationScalarFieldEnum
    having?: LocationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LocationCountAggregateInputType | true
    _avg?: LocationAvgAggregateInputType
    _sum?: LocationSumAggregateInputType
    _min?: LocationMinAggregateInputType
    _max?: LocationMaxAggregateInputType
  }

  export type LocationGroupByOutputType = {
    id: number
    address: string
    city: string
    state: string
    country: string
    clusterId: number | null
    _count: LocationCountAggregateOutputType | null
    _avg: LocationAvgAggregateOutputType | null
    _sum: LocationSumAggregateOutputType | null
    _min: LocationMinAggregateOutputType | null
    _max: LocationMaxAggregateOutputType | null
  }

  type GetLocationGroupByPayload<T extends LocationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LocationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LocationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LocationGroupByOutputType[P]>
            : GetScalarType<T[P], LocationGroupByOutputType[P]>
        }
      >
    >


  export type LocationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    address?: boolean
    city?: boolean
    state?: boolean
    country?: boolean
    clusterId?: boolean
    HealthReport?: boolean | Location$HealthReportArgs<ExtArgs>
    User?: boolean | Location$UserArgs<ExtArgs>
    WaterQualityReport?: boolean | Location$WaterQualityReportArgs<ExtArgs>
    cluster?: boolean | Location$clusterArgs<ExtArgs>
    _count?: boolean | LocationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["location"]>


  export type LocationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    address?: boolean
    city?: boolean
    state?: boolean
    country?: boolean
    clusterId?: boolean
    cluster?: boolean | Location$clusterArgs<ExtArgs>
  }, ExtArgs["result"]["location"]>

  export type LocationSelectScalar = {
    id?: boolean
    address?: boolean
    city?: boolean
    state?: boolean
    country?: boolean
    clusterId?: boolean
  }

  export type LocationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "address" | "city" | "state" | "country" | "clusterId", ExtArgs["result"]["location"]>
  export type LocationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    HealthReport?: boolean | Location$HealthReportArgs<ExtArgs>
    User?: boolean | Location$UserArgs<ExtArgs>
    WaterQualityReport?: boolean | Location$WaterQualityReportArgs<ExtArgs>
    cluster?: boolean | Location$clusterArgs<ExtArgs>
    _count?: boolean | LocationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type LocationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cluster?: boolean | Location$clusterArgs<ExtArgs>
  }

  export type $LocationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Location"
    objects: {
      HealthReport: Prisma.$HealthReportPayload<ExtArgs>[]
      User: Prisma.$UserPayload<ExtArgs>[]
      WaterQualityReport: Prisma.$WaterQualityReportPayload<ExtArgs>[]
      cluster: Prisma.$LocationClusterPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      address: string
      city: string
      state: string
      country: string
      clusterId: number | null
    }, ExtArgs["result"]["location"]>
    composites: {}
  }

  type LocationGetPayload<S extends boolean | null | undefined | LocationDefaultArgs> = $Result.GetResult<Prisma.$LocationPayload, S>

  type LocationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LocationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LocationCountAggregateInputType | true
    }

  export interface LocationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Location'], meta: { name: 'Location' } }
    /**
     * Find zero or one Location that matches the filter.
     * @param {LocationFindUniqueArgs} args - Arguments to find a Location
     * @example
     * // Get one Location
     * const location = await prisma.location.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LocationFindUniqueArgs>(args: SelectSubset<T, LocationFindUniqueArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Location that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LocationFindUniqueOrThrowArgs} args - Arguments to find a Location
     * @example
     * // Get one Location
     * const location = await prisma.location.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LocationFindUniqueOrThrowArgs>(args: SelectSubset<T, LocationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Location that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationFindFirstArgs} args - Arguments to find a Location
     * @example
     * // Get one Location
     * const location = await prisma.location.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LocationFindFirstArgs>(args?: SelectSubset<T, LocationFindFirstArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Location that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationFindFirstOrThrowArgs} args - Arguments to find a Location
     * @example
     * // Get one Location
     * const location = await prisma.location.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LocationFindFirstOrThrowArgs>(args?: SelectSubset<T, LocationFindFirstOrThrowArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Locations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Locations
     * const locations = await prisma.location.findMany()
     * 
     * // Get first 10 Locations
     * const locations = await prisma.location.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const locationWithIdOnly = await prisma.location.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LocationFindManyArgs>(args?: SelectSubset<T, LocationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Delete a Location.
     * @param {LocationDeleteArgs} args - Arguments to delete one Location.
     * @example
     * // Delete one Location
     * const Location = await prisma.location.delete({
     *   where: {
     *     // ... filter to delete one Location
     *   }
     * })
     * 
     */
    delete<T extends LocationDeleteArgs>(args: SelectSubset<T, LocationDeleteArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Location.
     * @param {LocationUpdateArgs} args - Arguments to update one Location.
     * @example
     * // Update one Location
     * const location = await prisma.location.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LocationUpdateArgs>(args: SelectSubset<T, LocationUpdateArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Locations.
     * @param {LocationDeleteManyArgs} args - Arguments to filter Locations to delete.
     * @example
     * // Delete a few Locations
     * const { count } = await prisma.location.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LocationDeleteManyArgs>(args?: SelectSubset<T, LocationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Locations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Locations
     * const location = await prisma.location.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LocationUpdateManyArgs>(args: SelectSubset<T, LocationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Locations and returns the data updated in the database.
     * @param {LocationUpdateManyAndReturnArgs} args - Arguments to update many Locations.
     * @example
     * // Update many Locations
     * const location = await prisma.location.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Locations and only return the `id`
     * const locationWithIdOnly = await prisma.location.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LocationUpdateManyAndReturnArgs>(args: SelectSubset<T, LocationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>


    /**
     * Count the number of Locations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationCountArgs} args - Arguments to filter Locations to count.
     * @example
     * // Count the number of Locations
     * const count = await prisma.location.count({
     *   where: {
     *     // ... the filter for the Locations we want to count
     *   }
     * })
    **/
    count<T extends LocationCountArgs>(
      args?: Subset<T, LocationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LocationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Location.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends LocationAggregateArgs>(args: Subset<T, LocationAggregateArgs>): Prisma.PrismaPromise<GetLocationAggregateType<T>>

    /**
     * Group by Location.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationGroupByArgs} args - Group by arguments.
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
      T extends LocationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LocationGroupByArgs['orderBy'] }
        : { orderBy?: LocationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, LocationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLocationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Location model
   */
  readonly fields: LocationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Location.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LocationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    HealthReport<T extends Location$HealthReportArgs<ExtArgs> = {}>(args?: Subset<T, Location$HealthReportArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    User<T extends Location$UserArgs<ExtArgs> = {}>(args?: Subset<T, Location$UserArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    WaterQualityReport<T extends Location$WaterQualityReportArgs<ExtArgs> = {}>(args?: Subset<T, Location$WaterQualityReportArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    cluster<T extends Location$clusterArgs<ExtArgs> = {}>(args?: Subset<T, Location$clusterArgs<ExtArgs>>): Prisma__LocationClusterClient<$Result.GetResult<Prisma.$LocationClusterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Location model
   */
  interface LocationFieldRefs {
    readonly id: FieldRef<"Location", 'Int'>
    readonly address: FieldRef<"Location", 'String'>
    readonly city: FieldRef<"Location", 'String'>
    readonly state: FieldRef<"Location", 'String'>
    readonly country: FieldRef<"Location", 'String'>
    readonly clusterId: FieldRef<"Location", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Location findUnique
   */
  export type LocationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    /**
     * Filter, which Location to fetch.
     */
    where: LocationWhereUniqueInput
  }

  /**
   * Location findUniqueOrThrow
   */
  export type LocationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    /**
     * Filter, which Location to fetch.
     */
    where: LocationWhereUniqueInput
  }

  /**
   * Location findFirst
   */
  export type LocationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    /**
     * Filter, which Location to fetch.
     */
    where?: LocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Locations to fetch.
     */
    orderBy?: LocationOrderByWithRelationInput | LocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Locations.
     */
    cursor?: LocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Locations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Locations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Locations.
     */
    distinct?: LocationScalarFieldEnum | LocationScalarFieldEnum[]
  }

  /**
   * Location findFirstOrThrow
   */
  export type LocationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    /**
     * Filter, which Location to fetch.
     */
    where?: LocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Locations to fetch.
     */
    orderBy?: LocationOrderByWithRelationInput | LocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Locations.
     */
    cursor?: LocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Locations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Locations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Locations.
     */
    distinct?: LocationScalarFieldEnum | LocationScalarFieldEnum[]
  }

  /**
   * Location findMany
   */
  export type LocationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    /**
     * Filter, which Locations to fetch.
     */
    where?: LocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Locations to fetch.
     */
    orderBy?: LocationOrderByWithRelationInput | LocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Locations.
     */
    cursor?: LocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Locations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Locations.
     */
    skip?: number
    distinct?: LocationScalarFieldEnum | LocationScalarFieldEnum[]
  }

  /**
   * Location update
   */
  export type LocationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    /**
     * The data needed to update a Location.
     */
    data: XOR<LocationUpdateInput, LocationUncheckedUpdateInput>
    /**
     * Choose, which Location to update.
     */
    where: LocationWhereUniqueInput
  }

  /**
   * Location updateMany
   */
  export type LocationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Locations.
     */
    data: XOR<LocationUpdateManyMutationInput, LocationUncheckedUpdateManyInput>
    /**
     * Filter which Locations to update
     */
    where?: LocationWhereInput
    /**
     * Limit how many Locations to update.
     */
    limit?: number
  }

  /**
   * Location updateManyAndReturn
   */
  export type LocationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * The data used to update Locations.
     */
    data: XOR<LocationUpdateManyMutationInput, LocationUncheckedUpdateManyInput>
    /**
     * Filter which Locations to update
     */
    where?: LocationWhereInput
    /**
     * Limit how many Locations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Location delete
   */
  export type LocationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    /**
     * Filter which Location to delete.
     */
    where: LocationWhereUniqueInput
  }

  /**
   * Location deleteMany
   */
  export type LocationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Locations to delete
     */
    where?: LocationWhereInput
    /**
     * Limit how many Locations to delete.
     */
    limit?: number
  }

  /**
   * Location.HealthReport
   */
  export type Location$HealthReportArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReport
     */
    select?: HealthReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReport
     */
    omit?: HealthReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportInclude<ExtArgs> | null
    where?: HealthReportWhereInput
    orderBy?: HealthReportOrderByWithRelationInput | HealthReportOrderByWithRelationInput[]
    cursor?: HealthReportWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HealthReportScalarFieldEnum | HealthReportScalarFieldEnum[]
  }

  /**
   * Location.User
   */
  export type Location$UserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Location.WaterQualityReport
   */
  export type Location$WaterQualityReportArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterQualityReport
     */
    select?: WaterQualityReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterQualityReport
     */
    omit?: WaterQualityReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterQualityReportInclude<ExtArgs> | null
    where?: WaterQualityReportWhereInput
    orderBy?: WaterQualityReportOrderByWithRelationInput | WaterQualityReportOrderByWithRelationInput[]
    cursor?: WaterQualityReportWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WaterQualityReportScalarFieldEnum | WaterQualityReportScalarFieldEnum[]
  }

  /**
   * Location.cluster
   */
  export type Location$clusterArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationCluster
     */
    select?: LocationClusterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LocationCluster
     */
    omit?: LocationClusterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationClusterInclude<ExtArgs> | null
    where?: LocationClusterWhereInput
  }

  /**
   * Location without action
   */
  export type LocationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
  }


  /**
   * Model HealthReport
   */

  export type AggregateHealthReport = {
    _count: HealthReportCountAggregateOutputType | null
    _avg: HealthReportAvgAggregateOutputType | null
    _sum: HealthReportSumAggregateOutputType | null
    _min: HealthReportMinAggregateOutputType | null
    _max: HealthReportMaxAggregateOutputType | null
  }

  export type HealthReportAvgAggregateOutputType = {
    id: number | null
    severity: number | null
    locationId: number | null
  }

  export type HealthReportSumAggregateOutputType = {
    id: number | null
    severity: number | null
    locationId: number | null
  }

  export type HealthReportMinAggregateOutputType = {
    id: number | null
    userCognitoId: string | null
    severity: number | null
    diseasePred: $Enums.Disease | null
    taste: string | null
    looks: string | null
    source: string | null
    locationId: number | null
    createdAt: Date | null
  }

  export type HealthReportMaxAggregateOutputType = {
    id: number | null
    userCognitoId: string | null
    severity: number | null
    diseasePred: $Enums.Disease | null
    taste: string | null
    looks: string | null
    source: string | null
    locationId: number | null
    createdAt: Date | null
  }

  export type HealthReportCountAggregateOutputType = {
    id: number
    userCognitoId: number
    symptoms: number
    severity: number
    diseasePred: number
    taste: number
    looks: number
    source: number
    locationId: number
    createdAt: number
    _all: number
  }


  export type HealthReportAvgAggregateInputType = {
    id?: true
    severity?: true
    locationId?: true
  }

  export type HealthReportSumAggregateInputType = {
    id?: true
    severity?: true
    locationId?: true
  }

  export type HealthReportMinAggregateInputType = {
    id?: true
    userCognitoId?: true
    severity?: true
    diseasePred?: true
    taste?: true
    looks?: true
    source?: true
    locationId?: true
    createdAt?: true
  }

  export type HealthReportMaxAggregateInputType = {
    id?: true
    userCognitoId?: true
    severity?: true
    diseasePred?: true
    taste?: true
    looks?: true
    source?: true
    locationId?: true
    createdAt?: true
  }

  export type HealthReportCountAggregateInputType = {
    id?: true
    userCognitoId?: true
    symptoms?: true
    severity?: true
    diseasePred?: true
    taste?: true
    looks?: true
    source?: true
    locationId?: true
    createdAt?: true
    _all?: true
  }

  export type HealthReportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthReport to aggregate.
     */
    where?: HealthReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthReports to fetch.
     */
    orderBy?: HealthReportOrderByWithRelationInput | HealthReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: HealthReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned HealthReports
    **/
    _count?: true | HealthReportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: HealthReportAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: HealthReportSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: HealthReportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: HealthReportMaxAggregateInputType
  }

  export type GetHealthReportAggregateType<T extends HealthReportAggregateArgs> = {
        [P in keyof T & keyof AggregateHealthReport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHealthReport[P]>
      : GetScalarType<T[P], AggregateHealthReport[P]>
  }




  export type HealthReportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthReportWhereInput
    orderBy?: HealthReportOrderByWithAggregationInput | HealthReportOrderByWithAggregationInput[]
    by: HealthReportScalarFieldEnum[] | HealthReportScalarFieldEnum
    having?: HealthReportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: HealthReportCountAggregateInputType | true
    _avg?: HealthReportAvgAggregateInputType
    _sum?: HealthReportSumAggregateInputType
    _min?: HealthReportMinAggregateInputType
    _max?: HealthReportMaxAggregateInputType
  }

  export type HealthReportGroupByOutputType = {
    id: number
    userCognitoId: string
    symptoms: string[]
    severity: number
    diseasePred: $Enums.Disease
    taste: string
    looks: string
    source: string
    locationId: number
    createdAt: Date
    _count: HealthReportCountAggregateOutputType | null
    _avg: HealthReportAvgAggregateOutputType | null
    _sum: HealthReportSumAggregateOutputType | null
    _min: HealthReportMinAggregateOutputType | null
    _max: HealthReportMaxAggregateOutputType | null
  }

  type GetHealthReportGroupByPayload<T extends HealthReportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<HealthReportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof HealthReportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], HealthReportGroupByOutputType[P]>
            : GetScalarType<T[P], HealthReportGroupByOutputType[P]>
        }
      >
    >


  export type HealthReportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userCognitoId?: boolean
    symptoms?: boolean
    severity?: boolean
    diseasePred?: boolean
    taste?: boolean
    looks?: boolean
    source?: boolean
    locationId?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["healthReport"]>

  export type HealthReportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userCognitoId?: boolean
    symptoms?: boolean
    severity?: boolean
    diseasePred?: boolean
    taste?: boolean
    looks?: boolean
    source?: boolean
    locationId?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["healthReport"]>

  export type HealthReportSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userCognitoId?: boolean
    symptoms?: boolean
    severity?: boolean
    diseasePred?: boolean
    taste?: boolean
    looks?: boolean
    source?: boolean
    locationId?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["healthReport"]>

  export type HealthReportSelectScalar = {
    id?: boolean
    userCognitoId?: boolean
    symptoms?: boolean
    severity?: boolean
    diseasePred?: boolean
    taste?: boolean
    looks?: boolean
    source?: boolean
    locationId?: boolean
    createdAt?: boolean
  }

  export type HealthReportOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userCognitoId" | "symptoms" | "severity" | "diseasePred" | "taste" | "looks" | "source" | "locationId" | "createdAt", ExtArgs["result"]["healthReport"]>
  export type HealthReportInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }
  export type HealthReportIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }
  export type HealthReportIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }

  export type $HealthReportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "HealthReport"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      location: Prisma.$LocationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userCognitoId: string
      symptoms: string[]
      severity: number
      diseasePred: $Enums.Disease
      taste: string
      looks: string
      source: string
      locationId: number
      createdAt: Date
    }, ExtArgs["result"]["healthReport"]>
    composites: {}
  }

  type HealthReportGetPayload<S extends boolean | null | undefined | HealthReportDefaultArgs> = $Result.GetResult<Prisma.$HealthReportPayload, S>

  type HealthReportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<HealthReportFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: HealthReportCountAggregateInputType | true
    }

  export interface HealthReportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['HealthReport'], meta: { name: 'HealthReport' } }
    /**
     * Find zero or one HealthReport that matches the filter.
     * @param {HealthReportFindUniqueArgs} args - Arguments to find a HealthReport
     * @example
     * // Get one HealthReport
     * const healthReport = await prisma.healthReport.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends HealthReportFindUniqueArgs>(args: SelectSubset<T, HealthReportFindUniqueArgs<ExtArgs>>): Prisma__HealthReportClient<$Result.GetResult<Prisma.$HealthReportPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one HealthReport that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {HealthReportFindUniqueOrThrowArgs} args - Arguments to find a HealthReport
     * @example
     * // Get one HealthReport
     * const healthReport = await prisma.healthReport.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends HealthReportFindUniqueOrThrowArgs>(args: SelectSubset<T, HealthReportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__HealthReportClient<$Result.GetResult<Prisma.$HealthReportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first HealthReport that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportFindFirstArgs} args - Arguments to find a HealthReport
     * @example
     * // Get one HealthReport
     * const healthReport = await prisma.healthReport.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends HealthReportFindFirstArgs>(args?: SelectSubset<T, HealthReportFindFirstArgs<ExtArgs>>): Prisma__HealthReportClient<$Result.GetResult<Prisma.$HealthReportPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first HealthReport that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportFindFirstOrThrowArgs} args - Arguments to find a HealthReport
     * @example
     * // Get one HealthReport
     * const healthReport = await prisma.healthReport.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends HealthReportFindFirstOrThrowArgs>(args?: SelectSubset<T, HealthReportFindFirstOrThrowArgs<ExtArgs>>): Prisma__HealthReportClient<$Result.GetResult<Prisma.$HealthReportPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more HealthReports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all HealthReports
     * const healthReports = await prisma.healthReport.findMany()
     * 
     * // Get first 10 HealthReports
     * const healthReports = await prisma.healthReport.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const healthReportWithIdOnly = await prisma.healthReport.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends HealthReportFindManyArgs>(args?: SelectSubset<T, HealthReportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a HealthReport.
     * @param {HealthReportCreateArgs} args - Arguments to create a HealthReport.
     * @example
     * // Create one HealthReport
     * const HealthReport = await prisma.healthReport.create({
     *   data: {
     *     // ... data to create a HealthReport
     *   }
     * })
     * 
     */
    create<T extends HealthReportCreateArgs>(args: SelectSubset<T, HealthReportCreateArgs<ExtArgs>>): Prisma__HealthReportClient<$Result.GetResult<Prisma.$HealthReportPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many HealthReports.
     * @param {HealthReportCreateManyArgs} args - Arguments to create many HealthReports.
     * @example
     * // Create many HealthReports
     * const healthReport = await prisma.healthReport.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends HealthReportCreateManyArgs>(args?: SelectSubset<T, HealthReportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many HealthReports and returns the data saved in the database.
     * @param {HealthReportCreateManyAndReturnArgs} args - Arguments to create many HealthReports.
     * @example
     * // Create many HealthReports
     * const healthReport = await prisma.healthReport.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many HealthReports and only return the `id`
     * const healthReportWithIdOnly = await prisma.healthReport.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends HealthReportCreateManyAndReturnArgs>(args?: SelectSubset<T, HealthReportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthReportPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a HealthReport.
     * @param {HealthReportDeleteArgs} args - Arguments to delete one HealthReport.
     * @example
     * // Delete one HealthReport
     * const HealthReport = await prisma.healthReport.delete({
     *   where: {
     *     // ... filter to delete one HealthReport
     *   }
     * })
     * 
     */
    delete<T extends HealthReportDeleteArgs>(args: SelectSubset<T, HealthReportDeleteArgs<ExtArgs>>): Prisma__HealthReportClient<$Result.GetResult<Prisma.$HealthReportPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one HealthReport.
     * @param {HealthReportUpdateArgs} args - Arguments to update one HealthReport.
     * @example
     * // Update one HealthReport
     * const healthReport = await prisma.healthReport.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends HealthReportUpdateArgs>(args: SelectSubset<T, HealthReportUpdateArgs<ExtArgs>>): Prisma__HealthReportClient<$Result.GetResult<Prisma.$HealthReportPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more HealthReports.
     * @param {HealthReportDeleteManyArgs} args - Arguments to filter HealthReports to delete.
     * @example
     * // Delete a few HealthReports
     * const { count } = await prisma.healthReport.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends HealthReportDeleteManyArgs>(args?: SelectSubset<T, HealthReportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HealthReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many HealthReports
     * const healthReport = await prisma.healthReport.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends HealthReportUpdateManyArgs>(args: SelectSubset<T, HealthReportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HealthReports and returns the data updated in the database.
     * @param {HealthReportUpdateManyAndReturnArgs} args - Arguments to update many HealthReports.
     * @example
     * // Update many HealthReports
     * const healthReport = await prisma.healthReport.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more HealthReports and only return the `id`
     * const healthReportWithIdOnly = await prisma.healthReport.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends HealthReportUpdateManyAndReturnArgs>(args: SelectSubset<T, HealthReportUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthReportPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one HealthReport.
     * @param {HealthReportUpsertArgs} args - Arguments to update or create a HealthReport.
     * @example
     * // Update or create a HealthReport
     * const healthReport = await prisma.healthReport.upsert({
     *   create: {
     *     // ... data to create a HealthReport
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the HealthReport we want to update
     *   }
     * })
     */
    upsert<T extends HealthReportUpsertArgs>(args: SelectSubset<T, HealthReportUpsertArgs<ExtArgs>>): Prisma__HealthReportClient<$Result.GetResult<Prisma.$HealthReportPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of HealthReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportCountArgs} args - Arguments to filter HealthReports to count.
     * @example
     * // Count the number of HealthReports
     * const count = await prisma.healthReport.count({
     *   where: {
     *     // ... the filter for the HealthReports we want to count
     *   }
     * })
    **/
    count<T extends HealthReportCountArgs>(
      args?: Subset<T, HealthReportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], HealthReportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a HealthReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends HealthReportAggregateArgs>(args: Subset<T, HealthReportAggregateArgs>): Prisma.PrismaPromise<GetHealthReportAggregateType<T>>

    /**
     * Group by HealthReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportGroupByArgs} args - Group by arguments.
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
      T extends HealthReportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: HealthReportGroupByArgs['orderBy'] }
        : { orderBy?: HealthReportGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, HealthReportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHealthReportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the HealthReport model
   */
  readonly fields: HealthReportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for HealthReport.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__HealthReportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    location<T extends LocationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, LocationDefaultArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the HealthReport model
   */
  interface HealthReportFieldRefs {
    readonly id: FieldRef<"HealthReport", 'Int'>
    readonly userCognitoId: FieldRef<"HealthReport", 'String'>
    readonly symptoms: FieldRef<"HealthReport", 'String[]'>
    readonly severity: FieldRef<"HealthReport", 'Float'>
    readonly diseasePred: FieldRef<"HealthReport", 'Disease'>
    readonly taste: FieldRef<"HealthReport", 'String'>
    readonly looks: FieldRef<"HealthReport", 'String'>
    readonly source: FieldRef<"HealthReport", 'String'>
    readonly locationId: FieldRef<"HealthReport", 'Int'>
    readonly createdAt: FieldRef<"HealthReport", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * HealthReport findUnique
   */
  export type HealthReportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReport
     */
    select?: HealthReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReport
     */
    omit?: HealthReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportInclude<ExtArgs> | null
    /**
     * Filter, which HealthReport to fetch.
     */
    where: HealthReportWhereUniqueInput
  }

  /**
   * HealthReport findUniqueOrThrow
   */
  export type HealthReportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReport
     */
    select?: HealthReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReport
     */
    omit?: HealthReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportInclude<ExtArgs> | null
    /**
     * Filter, which HealthReport to fetch.
     */
    where: HealthReportWhereUniqueInput
  }

  /**
   * HealthReport findFirst
   */
  export type HealthReportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReport
     */
    select?: HealthReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReport
     */
    omit?: HealthReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportInclude<ExtArgs> | null
    /**
     * Filter, which HealthReport to fetch.
     */
    where?: HealthReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthReports to fetch.
     */
    orderBy?: HealthReportOrderByWithRelationInput | HealthReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthReports.
     */
    cursor?: HealthReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthReports.
     */
    distinct?: HealthReportScalarFieldEnum | HealthReportScalarFieldEnum[]
  }

  /**
   * HealthReport findFirstOrThrow
   */
  export type HealthReportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReport
     */
    select?: HealthReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReport
     */
    omit?: HealthReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportInclude<ExtArgs> | null
    /**
     * Filter, which HealthReport to fetch.
     */
    where?: HealthReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthReports to fetch.
     */
    orderBy?: HealthReportOrderByWithRelationInput | HealthReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthReports.
     */
    cursor?: HealthReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthReports.
     */
    distinct?: HealthReportScalarFieldEnum | HealthReportScalarFieldEnum[]
  }

  /**
   * HealthReport findMany
   */
  export type HealthReportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReport
     */
    select?: HealthReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReport
     */
    omit?: HealthReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportInclude<ExtArgs> | null
    /**
     * Filter, which HealthReports to fetch.
     */
    where?: HealthReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthReports to fetch.
     */
    orderBy?: HealthReportOrderByWithRelationInput | HealthReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing HealthReports.
     */
    cursor?: HealthReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthReports.
     */
    skip?: number
    distinct?: HealthReportScalarFieldEnum | HealthReportScalarFieldEnum[]
  }

  /**
   * HealthReport create
   */
  export type HealthReportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReport
     */
    select?: HealthReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReport
     */
    omit?: HealthReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportInclude<ExtArgs> | null
    /**
     * The data needed to create a HealthReport.
     */
    data: XOR<HealthReportCreateInput, HealthReportUncheckedCreateInput>
  }

  /**
   * HealthReport createMany
   */
  export type HealthReportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many HealthReports.
     */
    data: HealthReportCreateManyInput | HealthReportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * HealthReport createManyAndReturn
   */
  export type HealthReportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReport
     */
    select?: HealthReportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReport
     */
    omit?: HealthReportOmit<ExtArgs> | null
    /**
     * The data used to create many HealthReports.
     */
    data: HealthReportCreateManyInput | HealthReportCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * HealthReport update
   */
  export type HealthReportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReport
     */
    select?: HealthReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReport
     */
    omit?: HealthReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportInclude<ExtArgs> | null
    /**
     * The data needed to update a HealthReport.
     */
    data: XOR<HealthReportUpdateInput, HealthReportUncheckedUpdateInput>
    /**
     * Choose, which HealthReport to update.
     */
    where: HealthReportWhereUniqueInput
  }

  /**
   * HealthReport updateMany
   */
  export type HealthReportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update HealthReports.
     */
    data: XOR<HealthReportUpdateManyMutationInput, HealthReportUncheckedUpdateManyInput>
    /**
     * Filter which HealthReports to update
     */
    where?: HealthReportWhereInput
    /**
     * Limit how many HealthReports to update.
     */
    limit?: number
  }

  /**
   * HealthReport updateManyAndReturn
   */
  export type HealthReportUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReport
     */
    select?: HealthReportSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReport
     */
    omit?: HealthReportOmit<ExtArgs> | null
    /**
     * The data used to update HealthReports.
     */
    data: XOR<HealthReportUpdateManyMutationInput, HealthReportUncheckedUpdateManyInput>
    /**
     * Filter which HealthReports to update
     */
    where?: HealthReportWhereInput
    /**
     * Limit how many HealthReports to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * HealthReport upsert
   */
  export type HealthReportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReport
     */
    select?: HealthReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReport
     */
    omit?: HealthReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportInclude<ExtArgs> | null
    /**
     * The filter to search for the HealthReport to update in case it exists.
     */
    where: HealthReportWhereUniqueInput
    /**
     * In case the HealthReport found by the `where` argument doesn't exist, create a new HealthReport with this data.
     */
    create: XOR<HealthReportCreateInput, HealthReportUncheckedCreateInput>
    /**
     * In case the HealthReport was found with the provided `where` argument, update it with this data.
     */
    update: XOR<HealthReportUpdateInput, HealthReportUncheckedUpdateInput>
  }

  /**
   * HealthReport delete
   */
  export type HealthReportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReport
     */
    select?: HealthReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReport
     */
    omit?: HealthReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportInclude<ExtArgs> | null
    /**
     * Filter which HealthReport to delete.
     */
    where: HealthReportWhereUniqueInput
  }

  /**
   * HealthReport deleteMany
   */
  export type HealthReportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthReports to delete
     */
    where?: HealthReportWhereInput
    /**
     * Limit how many HealthReports to delete.
     */
    limit?: number
  }

  /**
   * HealthReport without action
   */
  export type HealthReportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReport
     */
    select?: HealthReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReport
     */
    omit?: HealthReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportInclude<ExtArgs> | null
  }


  /**
   * Model WaterQualityReport
   */

  export type AggregateWaterQualityReport = {
    _count: WaterQualityReportCountAggregateOutputType | null
    _avg: WaterQualityReportAvgAggregateOutputType | null
    _sum: WaterQualityReportSumAggregateOutputType | null
    _min: WaterQualityReportMinAggregateOutputType | null
    _max: WaterQualityReportMaxAggregateOutputType | null
  }

  export type WaterQualityReportAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    turbidity: number | null
    pHlevel: number | null
    hardness: number | null
    tds: number | null
    chloramines: number | null
    suflates: number | null
    conductivity: number | null
    organicCarbon: number | null
    trihalomethanes: number | null
    qualityPred: number | null
    deviceId: number | null
    locationId: number | null
  }

  export type WaterQualityReportSumAggregateOutputType = {
    id: number | null
    userId: number | null
    turbidity: number | null
    pHlevel: number | null
    hardness: number | null
    tds: number | null
    chloramines: number | null
    suflates: number | null
    conductivity: number | null
    organicCarbon: number | null
    trihalomethanes: number | null
    qualityPred: number | null
    deviceId: number | null
    locationId: number | null
  }

  export type WaterQualityReportMinAggregateOutputType = {
    id: number | null
    userId: number | null
    turbidity: number | null
    pHlevel: number | null
    hardness: number | null
    tds: number | null
    chloramines: number | null
    suflates: number | null
    conductivity: number | null
    organicCarbon: number | null
    trihalomethanes: number | null
    qualityPred: number | null
    deviceId: number | null
    locationId: number | null
    createdAt: Date | null
  }

  export type WaterQualityReportMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    turbidity: number | null
    pHlevel: number | null
    hardness: number | null
    tds: number | null
    chloramines: number | null
    suflates: number | null
    conductivity: number | null
    organicCarbon: number | null
    trihalomethanes: number | null
    qualityPred: number | null
    deviceId: number | null
    locationId: number | null
    createdAt: Date | null
  }

  export type WaterQualityReportCountAggregateOutputType = {
    id: number
    userId: number
    turbidity: number
    pHlevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    qualityPred: number
    deviceId: number
    locationId: number
    createdAt: number
    _all: number
  }


  export type WaterQualityReportAvgAggregateInputType = {
    id?: true
    userId?: true
    turbidity?: true
    pHlevel?: true
    hardness?: true
    tds?: true
    chloramines?: true
    suflates?: true
    conductivity?: true
    organicCarbon?: true
    trihalomethanes?: true
    qualityPred?: true
    deviceId?: true
    locationId?: true
  }

  export type WaterQualityReportSumAggregateInputType = {
    id?: true
    userId?: true
    turbidity?: true
    pHlevel?: true
    hardness?: true
    tds?: true
    chloramines?: true
    suflates?: true
    conductivity?: true
    organicCarbon?: true
    trihalomethanes?: true
    qualityPred?: true
    deviceId?: true
    locationId?: true
  }

  export type WaterQualityReportMinAggregateInputType = {
    id?: true
    userId?: true
    turbidity?: true
    pHlevel?: true
    hardness?: true
    tds?: true
    chloramines?: true
    suflates?: true
    conductivity?: true
    organicCarbon?: true
    trihalomethanes?: true
    qualityPred?: true
    deviceId?: true
    locationId?: true
    createdAt?: true
  }

  export type WaterQualityReportMaxAggregateInputType = {
    id?: true
    userId?: true
    turbidity?: true
    pHlevel?: true
    hardness?: true
    tds?: true
    chloramines?: true
    suflates?: true
    conductivity?: true
    organicCarbon?: true
    trihalomethanes?: true
    qualityPred?: true
    deviceId?: true
    locationId?: true
    createdAt?: true
  }

  export type WaterQualityReportCountAggregateInputType = {
    id?: true
    userId?: true
    turbidity?: true
    pHlevel?: true
    hardness?: true
    tds?: true
    chloramines?: true
    suflates?: true
    conductivity?: true
    organicCarbon?: true
    trihalomethanes?: true
    qualityPred?: true
    deviceId?: true
    locationId?: true
    createdAt?: true
    _all?: true
  }

  export type WaterQualityReportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WaterQualityReport to aggregate.
     */
    where?: WaterQualityReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaterQualityReports to fetch.
     */
    orderBy?: WaterQualityReportOrderByWithRelationInput | WaterQualityReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WaterQualityReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaterQualityReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaterQualityReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WaterQualityReports
    **/
    _count?: true | WaterQualityReportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WaterQualityReportAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WaterQualityReportSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WaterQualityReportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WaterQualityReportMaxAggregateInputType
  }

  export type GetWaterQualityReportAggregateType<T extends WaterQualityReportAggregateArgs> = {
        [P in keyof T & keyof AggregateWaterQualityReport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWaterQualityReport[P]>
      : GetScalarType<T[P], AggregateWaterQualityReport[P]>
  }




  export type WaterQualityReportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WaterQualityReportWhereInput
    orderBy?: WaterQualityReportOrderByWithAggregationInput | WaterQualityReportOrderByWithAggregationInput[]
    by: WaterQualityReportScalarFieldEnum[] | WaterQualityReportScalarFieldEnum
    having?: WaterQualityReportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WaterQualityReportCountAggregateInputType | true
    _avg?: WaterQualityReportAvgAggregateInputType
    _sum?: WaterQualityReportSumAggregateInputType
    _min?: WaterQualityReportMinAggregateInputType
    _max?: WaterQualityReportMaxAggregateInputType
  }

  export type WaterQualityReportGroupByOutputType = {
    id: number
    userId: number
    turbidity: number
    pHlevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    qualityPred: number
    deviceId: number
    locationId: number
    createdAt: Date
    _count: WaterQualityReportCountAggregateOutputType | null
    _avg: WaterQualityReportAvgAggregateOutputType | null
    _sum: WaterQualityReportSumAggregateOutputType | null
    _min: WaterQualityReportMinAggregateOutputType | null
    _max: WaterQualityReportMaxAggregateOutputType | null
  }

  type GetWaterQualityReportGroupByPayload<T extends WaterQualityReportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WaterQualityReportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WaterQualityReportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WaterQualityReportGroupByOutputType[P]>
            : GetScalarType<T[P], WaterQualityReportGroupByOutputType[P]>
        }
      >
    >


  export type WaterQualityReportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    turbidity?: boolean
    pHlevel?: boolean
    hardness?: boolean
    tds?: boolean
    chloramines?: boolean
    suflates?: boolean
    conductivity?: boolean
    organicCarbon?: boolean
    trihalomethanes?: boolean
    qualityPred?: boolean
    deviceId?: boolean
    locationId?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["waterQualityReport"]>

  export type WaterQualityReportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    turbidity?: boolean
    pHlevel?: boolean
    hardness?: boolean
    tds?: boolean
    chloramines?: boolean
    suflates?: boolean
    conductivity?: boolean
    organicCarbon?: boolean
    trihalomethanes?: boolean
    qualityPred?: boolean
    deviceId?: boolean
    locationId?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["waterQualityReport"]>

  export type WaterQualityReportSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    turbidity?: boolean
    pHlevel?: boolean
    hardness?: boolean
    tds?: boolean
    chloramines?: boolean
    suflates?: boolean
    conductivity?: boolean
    organicCarbon?: boolean
    trihalomethanes?: boolean
    qualityPred?: boolean
    deviceId?: boolean
    locationId?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["waterQualityReport"]>

  export type WaterQualityReportSelectScalar = {
    id?: boolean
    userId?: boolean
    turbidity?: boolean
    pHlevel?: boolean
    hardness?: boolean
    tds?: boolean
    chloramines?: boolean
    suflates?: boolean
    conductivity?: boolean
    organicCarbon?: boolean
    trihalomethanes?: boolean
    qualityPred?: boolean
    deviceId?: boolean
    locationId?: boolean
    createdAt?: boolean
  }

  export type WaterQualityReportOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "turbidity" | "pHlevel" | "hardness" | "tds" | "chloramines" | "suflates" | "conductivity" | "organicCarbon" | "trihalomethanes" | "qualityPred" | "deviceId" | "locationId" | "createdAt", ExtArgs["result"]["waterQualityReport"]>
  export type WaterQualityReportInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }
  export type WaterQualityReportIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }
  export type WaterQualityReportIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }

  export type $WaterQualityReportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WaterQualityReport"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      location: Prisma.$LocationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      turbidity: number
      pHlevel: number
      hardness: number
      tds: number
      chloramines: number
      suflates: number
      conductivity: number
      organicCarbon: number
      trihalomethanes: number
      qualityPred: number
      deviceId: number
      locationId: number
      createdAt: Date
    }, ExtArgs["result"]["waterQualityReport"]>
    composites: {}
  }

  type WaterQualityReportGetPayload<S extends boolean | null | undefined | WaterQualityReportDefaultArgs> = $Result.GetResult<Prisma.$WaterQualityReportPayload, S>

  type WaterQualityReportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WaterQualityReportFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WaterQualityReportCountAggregateInputType | true
    }

  export interface WaterQualityReportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WaterQualityReport'], meta: { name: 'WaterQualityReport' } }
    /**
     * Find zero or one WaterQualityReport that matches the filter.
     * @param {WaterQualityReportFindUniqueArgs} args - Arguments to find a WaterQualityReport
     * @example
     * // Get one WaterQualityReport
     * const waterQualityReport = await prisma.waterQualityReport.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WaterQualityReportFindUniqueArgs>(args: SelectSubset<T, WaterQualityReportFindUniqueArgs<ExtArgs>>): Prisma__WaterQualityReportClient<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WaterQualityReport that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WaterQualityReportFindUniqueOrThrowArgs} args - Arguments to find a WaterQualityReport
     * @example
     * // Get one WaterQualityReport
     * const waterQualityReport = await prisma.waterQualityReport.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WaterQualityReportFindUniqueOrThrowArgs>(args: SelectSubset<T, WaterQualityReportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WaterQualityReportClient<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WaterQualityReport that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterQualityReportFindFirstArgs} args - Arguments to find a WaterQualityReport
     * @example
     * // Get one WaterQualityReport
     * const waterQualityReport = await prisma.waterQualityReport.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WaterQualityReportFindFirstArgs>(args?: SelectSubset<T, WaterQualityReportFindFirstArgs<ExtArgs>>): Prisma__WaterQualityReportClient<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WaterQualityReport that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterQualityReportFindFirstOrThrowArgs} args - Arguments to find a WaterQualityReport
     * @example
     * // Get one WaterQualityReport
     * const waterQualityReport = await prisma.waterQualityReport.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WaterQualityReportFindFirstOrThrowArgs>(args?: SelectSubset<T, WaterQualityReportFindFirstOrThrowArgs<ExtArgs>>): Prisma__WaterQualityReportClient<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WaterQualityReports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterQualityReportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WaterQualityReports
     * const waterQualityReports = await prisma.waterQualityReport.findMany()
     * 
     * // Get first 10 WaterQualityReports
     * const waterQualityReports = await prisma.waterQualityReport.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const waterQualityReportWithIdOnly = await prisma.waterQualityReport.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WaterQualityReportFindManyArgs>(args?: SelectSubset<T, WaterQualityReportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WaterQualityReport.
     * @param {WaterQualityReportCreateArgs} args - Arguments to create a WaterQualityReport.
     * @example
     * // Create one WaterQualityReport
     * const WaterQualityReport = await prisma.waterQualityReport.create({
     *   data: {
     *     // ... data to create a WaterQualityReport
     *   }
     * })
     * 
     */
    create<T extends WaterQualityReportCreateArgs>(args: SelectSubset<T, WaterQualityReportCreateArgs<ExtArgs>>): Prisma__WaterQualityReportClient<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WaterQualityReports.
     * @param {WaterQualityReportCreateManyArgs} args - Arguments to create many WaterQualityReports.
     * @example
     * // Create many WaterQualityReports
     * const waterQualityReport = await prisma.waterQualityReport.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WaterQualityReportCreateManyArgs>(args?: SelectSubset<T, WaterQualityReportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WaterQualityReports and returns the data saved in the database.
     * @param {WaterQualityReportCreateManyAndReturnArgs} args - Arguments to create many WaterQualityReports.
     * @example
     * // Create many WaterQualityReports
     * const waterQualityReport = await prisma.waterQualityReport.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WaterQualityReports and only return the `id`
     * const waterQualityReportWithIdOnly = await prisma.waterQualityReport.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WaterQualityReportCreateManyAndReturnArgs>(args?: SelectSubset<T, WaterQualityReportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WaterQualityReport.
     * @param {WaterQualityReportDeleteArgs} args - Arguments to delete one WaterQualityReport.
     * @example
     * // Delete one WaterQualityReport
     * const WaterQualityReport = await prisma.waterQualityReport.delete({
     *   where: {
     *     // ... filter to delete one WaterQualityReport
     *   }
     * })
     * 
     */
    delete<T extends WaterQualityReportDeleteArgs>(args: SelectSubset<T, WaterQualityReportDeleteArgs<ExtArgs>>): Prisma__WaterQualityReportClient<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WaterQualityReport.
     * @param {WaterQualityReportUpdateArgs} args - Arguments to update one WaterQualityReport.
     * @example
     * // Update one WaterQualityReport
     * const waterQualityReport = await prisma.waterQualityReport.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WaterQualityReportUpdateArgs>(args: SelectSubset<T, WaterQualityReportUpdateArgs<ExtArgs>>): Prisma__WaterQualityReportClient<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WaterQualityReports.
     * @param {WaterQualityReportDeleteManyArgs} args - Arguments to filter WaterQualityReports to delete.
     * @example
     * // Delete a few WaterQualityReports
     * const { count } = await prisma.waterQualityReport.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WaterQualityReportDeleteManyArgs>(args?: SelectSubset<T, WaterQualityReportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WaterQualityReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterQualityReportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WaterQualityReports
     * const waterQualityReport = await prisma.waterQualityReport.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WaterQualityReportUpdateManyArgs>(args: SelectSubset<T, WaterQualityReportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WaterQualityReports and returns the data updated in the database.
     * @param {WaterQualityReportUpdateManyAndReturnArgs} args - Arguments to update many WaterQualityReports.
     * @example
     * // Update many WaterQualityReports
     * const waterQualityReport = await prisma.waterQualityReport.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WaterQualityReports and only return the `id`
     * const waterQualityReportWithIdOnly = await prisma.waterQualityReport.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WaterQualityReportUpdateManyAndReturnArgs>(args: SelectSubset<T, WaterQualityReportUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WaterQualityReport.
     * @param {WaterQualityReportUpsertArgs} args - Arguments to update or create a WaterQualityReport.
     * @example
     * // Update or create a WaterQualityReport
     * const waterQualityReport = await prisma.waterQualityReport.upsert({
     *   create: {
     *     // ... data to create a WaterQualityReport
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WaterQualityReport we want to update
     *   }
     * })
     */
    upsert<T extends WaterQualityReportUpsertArgs>(args: SelectSubset<T, WaterQualityReportUpsertArgs<ExtArgs>>): Prisma__WaterQualityReportClient<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WaterQualityReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterQualityReportCountArgs} args - Arguments to filter WaterQualityReports to count.
     * @example
     * // Count the number of WaterQualityReports
     * const count = await prisma.waterQualityReport.count({
     *   where: {
     *     // ... the filter for the WaterQualityReports we want to count
     *   }
     * })
    **/
    count<T extends WaterQualityReportCountArgs>(
      args?: Subset<T, WaterQualityReportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WaterQualityReportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WaterQualityReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterQualityReportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends WaterQualityReportAggregateArgs>(args: Subset<T, WaterQualityReportAggregateArgs>): Prisma.PrismaPromise<GetWaterQualityReportAggregateType<T>>

    /**
     * Group by WaterQualityReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterQualityReportGroupByArgs} args - Group by arguments.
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
      T extends WaterQualityReportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WaterQualityReportGroupByArgs['orderBy'] }
        : { orderBy?: WaterQualityReportGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, WaterQualityReportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWaterQualityReportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WaterQualityReport model
   */
  readonly fields: WaterQualityReportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WaterQualityReport.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WaterQualityReportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    location<T extends LocationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, LocationDefaultArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the WaterQualityReport model
   */
  interface WaterQualityReportFieldRefs {
    readonly id: FieldRef<"WaterQualityReport", 'Int'>
    readonly userId: FieldRef<"WaterQualityReport", 'Int'>
    readonly turbidity: FieldRef<"WaterQualityReport", 'Float'>
    readonly pHlevel: FieldRef<"WaterQualityReport", 'Float'>
    readonly hardness: FieldRef<"WaterQualityReport", 'Float'>
    readonly tds: FieldRef<"WaterQualityReport", 'Float'>
    readonly chloramines: FieldRef<"WaterQualityReport", 'Float'>
    readonly suflates: FieldRef<"WaterQualityReport", 'Float'>
    readonly conductivity: FieldRef<"WaterQualityReport", 'Float'>
    readonly organicCarbon: FieldRef<"WaterQualityReport", 'Float'>
    readonly trihalomethanes: FieldRef<"WaterQualityReport", 'Float'>
    readonly qualityPred: FieldRef<"WaterQualityReport", 'Float'>
    readonly deviceId: FieldRef<"WaterQualityReport", 'Int'>
    readonly locationId: FieldRef<"WaterQualityReport", 'Int'>
    readonly createdAt: FieldRef<"WaterQualityReport", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WaterQualityReport findUnique
   */
  export type WaterQualityReportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterQualityReport
     */
    select?: WaterQualityReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterQualityReport
     */
    omit?: WaterQualityReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterQualityReportInclude<ExtArgs> | null
    /**
     * Filter, which WaterQualityReport to fetch.
     */
    where: WaterQualityReportWhereUniqueInput
  }

  /**
   * WaterQualityReport findUniqueOrThrow
   */
  export type WaterQualityReportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterQualityReport
     */
    select?: WaterQualityReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterQualityReport
     */
    omit?: WaterQualityReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterQualityReportInclude<ExtArgs> | null
    /**
     * Filter, which WaterQualityReport to fetch.
     */
    where: WaterQualityReportWhereUniqueInput
  }

  /**
   * WaterQualityReport findFirst
   */
  export type WaterQualityReportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterQualityReport
     */
    select?: WaterQualityReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterQualityReport
     */
    omit?: WaterQualityReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterQualityReportInclude<ExtArgs> | null
    /**
     * Filter, which WaterQualityReport to fetch.
     */
    where?: WaterQualityReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaterQualityReports to fetch.
     */
    orderBy?: WaterQualityReportOrderByWithRelationInput | WaterQualityReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WaterQualityReports.
     */
    cursor?: WaterQualityReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaterQualityReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaterQualityReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaterQualityReports.
     */
    distinct?: WaterQualityReportScalarFieldEnum | WaterQualityReportScalarFieldEnum[]
  }

  /**
   * WaterQualityReport findFirstOrThrow
   */
  export type WaterQualityReportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterQualityReport
     */
    select?: WaterQualityReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterQualityReport
     */
    omit?: WaterQualityReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterQualityReportInclude<ExtArgs> | null
    /**
     * Filter, which WaterQualityReport to fetch.
     */
    where?: WaterQualityReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaterQualityReports to fetch.
     */
    orderBy?: WaterQualityReportOrderByWithRelationInput | WaterQualityReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WaterQualityReports.
     */
    cursor?: WaterQualityReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaterQualityReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaterQualityReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaterQualityReports.
     */
    distinct?: WaterQualityReportScalarFieldEnum | WaterQualityReportScalarFieldEnum[]
  }

  /**
   * WaterQualityReport findMany
   */
  export type WaterQualityReportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterQualityReport
     */
    select?: WaterQualityReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterQualityReport
     */
    omit?: WaterQualityReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterQualityReportInclude<ExtArgs> | null
    /**
     * Filter, which WaterQualityReports to fetch.
     */
    where?: WaterQualityReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaterQualityReports to fetch.
     */
    orderBy?: WaterQualityReportOrderByWithRelationInput | WaterQualityReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WaterQualityReports.
     */
    cursor?: WaterQualityReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaterQualityReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaterQualityReports.
     */
    skip?: number
    distinct?: WaterQualityReportScalarFieldEnum | WaterQualityReportScalarFieldEnum[]
  }

  /**
   * WaterQualityReport create
   */
  export type WaterQualityReportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterQualityReport
     */
    select?: WaterQualityReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterQualityReport
     */
    omit?: WaterQualityReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterQualityReportInclude<ExtArgs> | null
    /**
     * The data needed to create a WaterQualityReport.
     */
    data: XOR<WaterQualityReportCreateInput, WaterQualityReportUncheckedCreateInput>
  }

  /**
   * WaterQualityReport createMany
   */
  export type WaterQualityReportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WaterQualityReports.
     */
    data: WaterQualityReportCreateManyInput | WaterQualityReportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WaterQualityReport createManyAndReturn
   */
  export type WaterQualityReportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterQualityReport
     */
    select?: WaterQualityReportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WaterQualityReport
     */
    omit?: WaterQualityReportOmit<ExtArgs> | null
    /**
     * The data used to create many WaterQualityReports.
     */
    data: WaterQualityReportCreateManyInput | WaterQualityReportCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterQualityReportIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WaterQualityReport update
   */
  export type WaterQualityReportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterQualityReport
     */
    select?: WaterQualityReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterQualityReport
     */
    omit?: WaterQualityReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterQualityReportInclude<ExtArgs> | null
    /**
     * The data needed to update a WaterQualityReport.
     */
    data: XOR<WaterQualityReportUpdateInput, WaterQualityReportUncheckedUpdateInput>
    /**
     * Choose, which WaterQualityReport to update.
     */
    where: WaterQualityReportWhereUniqueInput
  }

  /**
   * WaterQualityReport updateMany
   */
  export type WaterQualityReportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WaterQualityReports.
     */
    data: XOR<WaterQualityReportUpdateManyMutationInput, WaterQualityReportUncheckedUpdateManyInput>
    /**
     * Filter which WaterQualityReports to update
     */
    where?: WaterQualityReportWhereInput
    /**
     * Limit how many WaterQualityReports to update.
     */
    limit?: number
  }

  /**
   * WaterQualityReport updateManyAndReturn
   */
  export type WaterQualityReportUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterQualityReport
     */
    select?: WaterQualityReportSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WaterQualityReport
     */
    omit?: WaterQualityReportOmit<ExtArgs> | null
    /**
     * The data used to update WaterQualityReports.
     */
    data: XOR<WaterQualityReportUpdateManyMutationInput, WaterQualityReportUncheckedUpdateManyInput>
    /**
     * Filter which WaterQualityReports to update
     */
    where?: WaterQualityReportWhereInput
    /**
     * Limit how many WaterQualityReports to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterQualityReportIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * WaterQualityReport upsert
   */
  export type WaterQualityReportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterQualityReport
     */
    select?: WaterQualityReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterQualityReport
     */
    omit?: WaterQualityReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterQualityReportInclude<ExtArgs> | null
    /**
     * The filter to search for the WaterQualityReport to update in case it exists.
     */
    where: WaterQualityReportWhereUniqueInput
    /**
     * In case the WaterQualityReport found by the `where` argument doesn't exist, create a new WaterQualityReport with this data.
     */
    create: XOR<WaterQualityReportCreateInput, WaterQualityReportUncheckedCreateInput>
    /**
     * In case the WaterQualityReport was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WaterQualityReportUpdateInput, WaterQualityReportUncheckedUpdateInput>
  }

  /**
   * WaterQualityReport delete
   */
  export type WaterQualityReportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterQualityReport
     */
    select?: WaterQualityReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterQualityReport
     */
    omit?: WaterQualityReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterQualityReportInclude<ExtArgs> | null
    /**
     * Filter which WaterQualityReport to delete.
     */
    where: WaterQualityReportWhereUniqueInput
  }

  /**
   * WaterQualityReport deleteMany
   */
  export type WaterQualityReportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WaterQualityReports to delete
     */
    where?: WaterQualityReportWhereInput
    /**
     * Limit how many WaterQualityReports to delete.
     */
    limit?: number
  }

  /**
   * WaterQualityReport without action
   */
  export type WaterQualityReportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterQualityReport
     */
    select?: WaterQualityReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterQualityReport
     */
    omit?: WaterQualityReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterQualityReportInclude<ExtArgs> | null
  }


  /**
   * Model LocationCluster
   */

  export type AggregateLocationCluster = {
    _count: LocationClusterCountAggregateOutputType | null
    _avg: LocationClusterAvgAggregateOutputType | null
    _sum: LocationClusterSumAggregateOutputType | null
    _min: LocationClusterMinAggregateOutputType | null
    _max: LocationClusterMaxAggregateOutputType | null
  }

  export type LocationClusterAvgAggregateOutputType = {
    id: number | null
  }

  export type LocationClusterSumAggregateOutputType = {
    id: number | null
  }

  export type LocationClusterMinAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    createdAt: Date | null
  }

  export type LocationClusterMaxAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    createdAt: Date | null
  }

  export type LocationClusterCountAggregateOutputType = {
    id: number
    name: number
    description: number
    createdAt: number
    _all: number
  }


  export type LocationClusterAvgAggregateInputType = {
    id?: true
  }

  export type LocationClusterSumAggregateInputType = {
    id?: true
  }

  export type LocationClusterMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    createdAt?: true
  }

  export type LocationClusterMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    createdAt?: true
  }

  export type LocationClusterCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    createdAt?: true
    _all?: true
  }

  export type LocationClusterAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LocationCluster to aggregate.
     */
    where?: LocationClusterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LocationClusters to fetch.
     */
    orderBy?: LocationClusterOrderByWithRelationInput | LocationClusterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LocationClusterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LocationClusters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LocationClusters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LocationClusters
    **/
    _count?: true | LocationClusterCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LocationClusterAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LocationClusterSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LocationClusterMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LocationClusterMaxAggregateInputType
  }

  export type GetLocationClusterAggregateType<T extends LocationClusterAggregateArgs> = {
        [P in keyof T & keyof AggregateLocationCluster]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLocationCluster[P]>
      : GetScalarType<T[P], AggregateLocationCluster[P]>
  }




  export type LocationClusterGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LocationClusterWhereInput
    orderBy?: LocationClusterOrderByWithAggregationInput | LocationClusterOrderByWithAggregationInput[]
    by: LocationClusterScalarFieldEnum[] | LocationClusterScalarFieldEnum
    having?: LocationClusterScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LocationClusterCountAggregateInputType | true
    _avg?: LocationClusterAvgAggregateInputType
    _sum?: LocationClusterSumAggregateInputType
    _min?: LocationClusterMinAggregateInputType
    _max?: LocationClusterMaxAggregateInputType
  }

  export type LocationClusterGroupByOutputType = {
    id: number
    name: string
    description: string
    createdAt: Date
    _count: LocationClusterCountAggregateOutputType | null
    _avg: LocationClusterAvgAggregateOutputType | null
    _sum: LocationClusterSumAggregateOutputType | null
    _min: LocationClusterMinAggregateOutputType | null
    _max: LocationClusterMaxAggregateOutputType | null
  }

  type GetLocationClusterGroupByPayload<T extends LocationClusterGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LocationClusterGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LocationClusterGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LocationClusterGroupByOutputType[P]>
            : GetScalarType<T[P], LocationClusterGroupByOutputType[P]>
        }
      >
    >


  export type LocationClusterSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
    locations?: boolean | LocationCluster$locationsArgs<ExtArgs>
    alerts?: boolean | LocationCluster$alertsArgs<ExtArgs>
    _count?: boolean | LocationClusterCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["locationCluster"]>

  export type LocationClusterSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["locationCluster"]>

  export type LocationClusterSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["locationCluster"]>

  export type LocationClusterSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
  }

  export type LocationClusterOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "createdAt", ExtArgs["result"]["locationCluster"]>
  export type LocationClusterInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    locations?: boolean | LocationCluster$locationsArgs<ExtArgs>
    alerts?: boolean | LocationCluster$alertsArgs<ExtArgs>
    _count?: boolean | LocationClusterCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type LocationClusterIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type LocationClusterIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $LocationClusterPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LocationCluster"
    objects: {
      locations: Prisma.$LocationPayload<ExtArgs>[]
      alerts: Prisma.$AlertPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      description: string
      createdAt: Date
    }, ExtArgs["result"]["locationCluster"]>
    composites: {}
  }

  type LocationClusterGetPayload<S extends boolean | null | undefined | LocationClusterDefaultArgs> = $Result.GetResult<Prisma.$LocationClusterPayload, S>

  type LocationClusterCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LocationClusterFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LocationClusterCountAggregateInputType | true
    }

  export interface LocationClusterDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LocationCluster'], meta: { name: 'LocationCluster' } }
    /**
     * Find zero or one LocationCluster that matches the filter.
     * @param {LocationClusterFindUniqueArgs} args - Arguments to find a LocationCluster
     * @example
     * // Get one LocationCluster
     * const locationCluster = await prisma.locationCluster.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LocationClusterFindUniqueArgs>(args: SelectSubset<T, LocationClusterFindUniqueArgs<ExtArgs>>): Prisma__LocationClusterClient<$Result.GetResult<Prisma.$LocationClusterPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LocationCluster that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LocationClusterFindUniqueOrThrowArgs} args - Arguments to find a LocationCluster
     * @example
     * // Get one LocationCluster
     * const locationCluster = await prisma.locationCluster.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LocationClusterFindUniqueOrThrowArgs>(args: SelectSubset<T, LocationClusterFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LocationClusterClient<$Result.GetResult<Prisma.$LocationClusterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LocationCluster that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationClusterFindFirstArgs} args - Arguments to find a LocationCluster
     * @example
     * // Get one LocationCluster
     * const locationCluster = await prisma.locationCluster.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LocationClusterFindFirstArgs>(args?: SelectSubset<T, LocationClusterFindFirstArgs<ExtArgs>>): Prisma__LocationClusterClient<$Result.GetResult<Prisma.$LocationClusterPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LocationCluster that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationClusterFindFirstOrThrowArgs} args - Arguments to find a LocationCluster
     * @example
     * // Get one LocationCluster
     * const locationCluster = await prisma.locationCluster.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LocationClusterFindFirstOrThrowArgs>(args?: SelectSubset<T, LocationClusterFindFirstOrThrowArgs<ExtArgs>>): Prisma__LocationClusterClient<$Result.GetResult<Prisma.$LocationClusterPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LocationClusters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationClusterFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LocationClusters
     * const locationClusters = await prisma.locationCluster.findMany()
     * 
     * // Get first 10 LocationClusters
     * const locationClusters = await prisma.locationCluster.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const locationClusterWithIdOnly = await prisma.locationCluster.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LocationClusterFindManyArgs>(args?: SelectSubset<T, LocationClusterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LocationClusterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LocationCluster.
     * @param {LocationClusterCreateArgs} args - Arguments to create a LocationCluster.
     * @example
     * // Create one LocationCluster
     * const LocationCluster = await prisma.locationCluster.create({
     *   data: {
     *     // ... data to create a LocationCluster
     *   }
     * })
     * 
     */
    create<T extends LocationClusterCreateArgs>(args: SelectSubset<T, LocationClusterCreateArgs<ExtArgs>>): Prisma__LocationClusterClient<$Result.GetResult<Prisma.$LocationClusterPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LocationClusters.
     * @param {LocationClusterCreateManyArgs} args - Arguments to create many LocationClusters.
     * @example
     * // Create many LocationClusters
     * const locationCluster = await prisma.locationCluster.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LocationClusterCreateManyArgs>(args?: SelectSubset<T, LocationClusterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LocationClusters and returns the data saved in the database.
     * @param {LocationClusterCreateManyAndReturnArgs} args - Arguments to create many LocationClusters.
     * @example
     * // Create many LocationClusters
     * const locationCluster = await prisma.locationCluster.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LocationClusters and only return the `id`
     * const locationClusterWithIdOnly = await prisma.locationCluster.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LocationClusterCreateManyAndReturnArgs>(args?: SelectSubset<T, LocationClusterCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LocationClusterPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LocationCluster.
     * @param {LocationClusterDeleteArgs} args - Arguments to delete one LocationCluster.
     * @example
     * // Delete one LocationCluster
     * const LocationCluster = await prisma.locationCluster.delete({
     *   where: {
     *     // ... filter to delete one LocationCluster
     *   }
     * })
     * 
     */
    delete<T extends LocationClusterDeleteArgs>(args: SelectSubset<T, LocationClusterDeleteArgs<ExtArgs>>): Prisma__LocationClusterClient<$Result.GetResult<Prisma.$LocationClusterPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LocationCluster.
     * @param {LocationClusterUpdateArgs} args - Arguments to update one LocationCluster.
     * @example
     * // Update one LocationCluster
     * const locationCluster = await prisma.locationCluster.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LocationClusterUpdateArgs>(args: SelectSubset<T, LocationClusterUpdateArgs<ExtArgs>>): Prisma__LocationClusterClient<$Result.GetResult<Prisma.$LocationClusterPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LocationClusters.
     * @param {LocationClusterDeleteManyArgs} args - Arguments to filter LocationClusters to delete.
     * @example
     * // Delete a few LocationClusters
     * const { count } = await prisma.locationCluster.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LocationClusterDeleteManyArgs>(args?: SelectSubset<T, LocationClusterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LocationClusters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationClusterUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LocationClusters
     * const locationCluster = await prisma.locationCluster.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LocationClusterUpdateManyArgs>(args: SelectSubset<T, LocationClusterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LocationClusters and returns the data updated in the database.
     * @param {LocationClusterUpdateManyAndReturnArgs} args - Arguments to update many LocationClusters.
     * @example
     * // Update many LocationClusters
     * const locationCluster = await prisma.locationCluster.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LocationClusters and only return the `id`
     * const locationClusterWithIdOnly = await prisma.locationCluster.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LocationClusterUpdateManyAndReturnArgs>(args: SelectSubset<T, LocationClusterUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LocationClusterPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LocationCluster.
     * @param {LocationClusterUpsertArgs} args - Arguments to update or create a LocationCluster.
     * @example
     * // Update or create a LocationCluster
     * const locationCluster = await prisma.locationCluster.upsert({
     *   create: {
     *     // ... data to create a LocationCluster
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LocationCluster we want to update
     *   }
     * })
     */
    upsert<T extends LocationClusterUpsertArgs>(args: SelectSubset<T, LocationClusterUpsertArgs<ExtArgs>>): Prisma__LocationClusterClient<$Result.GetResult<Prisma.$LocationClusterPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LocationClusters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationClusterCountArgs} args - Arguments to filter LocationClusters to count.
     * @example
     * // Count the number of LocationClusters
     * const count = await prisma.locationCluster.count({
     *   where: {
     *     // ... the filter for the LocationClusters we want to count
     *   }
     * })
    **/
    count<T extends LocationClusterCountArgs>(
      args?: Subset<T, LocationClusterCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LocationClusterCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LocationCluster.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationClusterAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends LocationClusterAggregateArgs>(args: Subset<T, LocationClusterAggregateArgs>): Prisma.PrismaPromise<GetLocationClusterAggregateType<T>>

    /**
     * Group by LocationCluster.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationClusterGroupByArgs} args - Group by arguments.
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
      T extends LocationClusterGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LocationClusterGroupByArgs['orderBy'] }
        : { orderBy?: LocationClusterGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, LocationClusterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLocationClusterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LocationCluster model
   */
  readonly fields: LocationClusterFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LocationCluster.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LocationClusterClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    locations<T extends LocationCluster$locationsArgs<ExtArgs> = {}>(args?: Subset<T, LocationCluster$locationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    alerts<T extends LocationCluster$alertsArgs<ExtArgs> = {}>(args?: Subset<T, LocationCluster$alertsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the LocationCluster model
   */
  interface LocationClusterFieldRefs {
    readonly id: FieldRef<"LocationCluster", 'Int'>
    readonly name: FieldRef<"LocationCluster", 'String'>
    readonly description: FieldRef<"LocationCluster", 'String'>
    readonly createdAt: FieldRef<"LocationCluster", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LocationCluster findUnique
   */
  export type LocationClusterFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationCluster
     */
    select?: LocationClusterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LocationCluster
     */
    omit?: LocationClusterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationClusterInclude<ExtArgs> | null
    /**
     * Filter, which LocationCluster to fetch.
     */
    where: LocationClusterWhereUniqueInput
  }

  /**
   * LocationCluster findUniqueOrThrow
   */
  export type LocationClusterFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationCluster
     */
    select?: LocationClusterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LocationCluster
     */
    omit?: LocationClusterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationClusterInclude<ExtArgs> | null
    /**
     * Filter, which LocationCluster to fetch.
     */
    where: LocationClusterWhereUniqueInput
  }

  /**
   * LocationCluster findFirst
   */
  export type LocationClusterFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationCluster
     */
    select?: LocationClusterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LocationCluster
     */
    omit?: LocationClusterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationClusterInclude<ExtArgs> | null
    /**
     * Filter, which LocationCluster to fetch.
     */
    where?: LocationClusterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LocationClusters to fetch.
     */
    orderBy?: LocationClusterOrderByWithRelationInput | LocationClusterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LocationClusters.
     */
    cursor?: LocationClusterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LocationClusters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LocationClusters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LocationClusters.
     */
    distinct?: LocationClusterScalarFieldEnum | LocationClusterScalarFieldEnum[]
  }

  /**
   * LocationCluster findFirstOrThrow
   */
  export type LocationClusterFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationCluster
     */
    select?: LocationClusterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LocationCluster
     */
    omit?: LocationClusterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationClusterInclude<ExtArgs> | null
    /**
     * Filter, which LocationCluster to fetch.
     */
    where?: LocationClusterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LocationClusters to fetch.
     */
    orderBy?: LocationClusterOrderByWithRelationInput | LocationClusterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LocationClusters.
     */
    cursor?: LocationClusterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LocationClusters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LocationClusters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LocationClusters.
     */
    distinct?: LocationClusterScalarFieldEnum | LocationClusterScalarFieldEnum[]
  }

  /**
   * LocationCluster findMany
   */
  export type LocationClusterFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationCluster
     */
    select?: LocationClusterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LocationCluster
     */
    omit?: LocationClusterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationClusterInclude<ExtArgs> | null
    /**
     * Filter, which LocationClusters to fetch.
     */
    where?: LocationClusterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LocationClusters to fetch.
     */
    orderBy?: LocationClusterOrderByWithRelationInput | LocationClusterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LocationClusters.
     */
    cursor?: LocationClusterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LocationClusters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LocationClusters.
     */
    skip?: number
    distinct?: LocationClusterScalarFieldEnum | LocationClusterScalarFieldEnum[]
  }

  /**
   * LocationCluster create
   */
  export type LocationClusterCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationCluster
     */
    select?: LocationClusterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LocationCluster
     */
    omit?: LocationClusterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationClusterInclude<ExtArgs> | null
    /**
     * The data needed to create a LocationCluster.
     */
    data: XOR<LocationClusterCreateInput, LocationClusterUncheckedCreateInput>
  }

  /**
   * LocationCluster createMany
   */
  export type LocationClusterCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LocationClusters.
     */
    data: LocationClusterCreateManyInput | LocationClusterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LocationCluster createManyAndReturn
   */
  export type LocationClusterCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationCluster
     */
    select?: LocationClusterSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LocationCluster
     */
    omit?: LocationClusterOmit<ExtArgs> | null
    /**
     * The data used to create many LocationClusters.
     */
    data: LocationClusterCreateManyInput | LocationClusterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LocationCluster update
   */
  export type LocationClusterUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationCluster
     */
    select?: LocationClusterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LocationCluster
     */
    omit?: LocationClusterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationClusterInclude<ExtArgs> | null
    /**
     * The data needed to update a LocationCluster.
     */
    data: XOR<LocationClusterUpdateInput, LocationClusterUncheckedUpdateInput>
    /**
     * Choose, which LocationCluster to update.
     */
    where: LocationClusterWhereUniqueInput
  }

  /**
   * LocationCluster updateMany
   */
  export type LocationClusterUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LocationClusters.
     */
    data: XOR<LocationClusterUpdateManyMutationInput, LocationClusterUncheckedUpdateManyInput>
    /**
     * Filter which LocationClusters to update
     */
    where?: LocationClusterWhereInput
    /**
     * Limit how many LocationClusters to update.
     */
    limit?: number
  }

  /**
   * LocationCluster updateManyAndReturn
   */
  export type LocationClusterUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationCluster
     */
    select?: LocationClusterSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LocationCluster
     */
    omit?: LocationClusterOmit<ExtArgs> | null
    /**
     * The data used to update LocationClusters.
     */
    data: XOR<LocationClusterUpdateManyMutationInput, LocationClusterUncheckedUpdateManyInput>
    /**
     * Filter which LocationClusters to update
     */
    where?: LocationClusterWhereInput
    /**
     * Limit how many LocationClusters to update.
     */
    limit?: number
  }

  /**
   * LocationCluster upsert
   */
  export type LocationClusterUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationCluster
     */
    select?: LocationClusterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LocationCluster
     */
    omit?: LocationClusterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationClusterInclude<ExtArgs> | null
    /**
     * The filter to search for the LocationCluster to update in case it exists.
     */
    where: LocationClusterWhereUniqueInput
    /**
     * In case the LocationCluster found by the `where` argument doesn't exist, create a new LocationCluster with this data.
     */
    create: XOR<LocationClusterCreateInput, LocationClusterUncheckedCreateInput>
    /**
     * In case the LocationCluster was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LocationClusterUpdateInput, LocationClusterUncheckedUpdateInput>
  }

  /**
   * LocationCluster delete
   */
  export type LocationClusterDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationCluster
     */
    select?: LocationClusterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LocationCluster
     */
    omit?: LocationClusterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationClusterInclude<ExtArgs> | null
    /**
     * Filter which LocationCluster to delete.
     */
    where: LocationClusterWhereUniqueInput
  }

  /**
   * LocationCluster deleteMany
   */
  export type LocationClusterDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LocationClusters to delete
     */
    where?: LocationClusterWhereInput
    /**
     * Limit how many LocationClusters to delete.
     */
    limit?: number
  }

  /**
   * LocationCluster.locations
   */
  export type LocationCluster$locationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    where?: LocationWhereInput
    orderBy?: LocationOrderByWithRelationInput | LocationOrderByWithRelationInput[]
    cursor?: LocationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LocationScalarFieldEnum | LocationScalarFieldEnum[]
  }

  /**
   * LocationCluster.alerts
   */
  export type LocationCluster$alertsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    where?: AlertWhereInput
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    cursor?: AlertWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AlertScalarFieldEnum | AlertScalarFieldEnum[]
  }

  /**
   * LocationCluster without action
   */
  export type LocationClusterDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationCluster
     */
    select?: LocationClusterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LocationCluster
     */
    omit?: LocationClusterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationClusterInclude<ExtArgs> | null
  }


  /**
   * Model Alert
   */

  export type AggregateAlert = {
    _count: AlertCountAggregateOutputType | null
    _avg: AlertAvgAggregateOutputType | null
    _sum: AlertSumAggregateOutputType | null
    _min: AlertMinAggregateOutputType | null
    _max: AlertMaxAggregateOutputType | null
  }

  export type AlertAvgAggregateOutputType = {
    id: number | null
    clusterId: number | null
  }

  export type AlertSumAggregateOutputType = {
    id: number | null
    clusterId: number | null
  }

  export type AlertMinAggregateOutputType = {
    id: number | null
    message: string | null
    severity: $Enums.Severity | null
    clusterId: number | null
    createdAt: Date | null
  }

  export type AlertMaxAggregateOutputType = {
    id: number | null
    message: string | null
    severity: $Enums.Severity | null
    clusterId: number | null
    createdAt: Date | null
  }

  export type AlertCountAggregateOutputType = {
    id: number
    message: number
    severity: number
    clusterId: number
    createdAt: number
    _all: number
  }


  export type AlertAvgAggregateInputType = {
    id?: true
    clusterId?: true
  }

  export type AlertSumAggregateInputType = {
    id?: true
    clusterId?: true
  }

  export type AlertMinAggregateInputType = {
    id?: true
    message?: true
    severity?: true
    clusterId?: true
    createdAt?: true
  }

  export type AlertMaxAggregateInputType = {
    id?: true
    message?: true
    severity?: true
    clusterId?: true
    createdAt?: true
  }

  export type AlertCountAggregateInputType = {
    id?: true
    message?: true
    severity?: true
    clusterId?: true
    createdAt?: true
    _all?: true
  }

  export type AlertAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Alert to aggregate.
     */
    where?: AlertWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Alerts to fetch.
     */
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AlertWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Alerts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Alerts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Alerts
    **/
    _count?: true | AlertCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AlertAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AlertSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AlertMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AlertMaxAggregateInputType
  }

  export type GetAlertAggregateType<T extends AlertAggregateArgs> = {
        [P in keyof T & keyof AggregateAlert]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAlert[P]>
      : GetScalarType<T[P], AggregateAlert[P]>
  }




  export type AlertGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AlertWhereInput
    orderBy?: AlertOrderByWithAggregationInput | AlertOrderByWithAggregationInput[]
    by: AlertScalarFieldEnum[] | AlertScalarFieldEnum
    having?: AlertScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AlertCountAggregateInputType | true
    _avg?: AlertAvgAggregateInputType
    _sum?: AlertSumAggregateInputType
    _min?: AlertMinAggregateInputType
    _max?: AlertMaxAggregateInputType
  }

  export type AlertGroupByOutputType = {
    id: number
    message: string
    severity: $Enums.Severity
    clusterId: number
    createdAt: Date
    _count: AlertCountAggregateOutputType | null
    _avg: AlertAvgAggregateOutputType | null
    _sum: AlertSumAggregateOutputType | null
    _min: AlertMinAggregateOutputType | null
    _max: AlertMaxAggregateOutputType | null
  }

  type GetAlertGroupByPayload<T extends AlertGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AlertGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AlertGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AlertGroupByOutputType[P]>
            : GetScalarType<T[P], AlertGroupByOutputType[P]>
        }
      >
    >


  export type AlertSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    message?: boolean
    severity?: boolean
    clusterId?: boolean
    createdAt?: boolean
    cluster?: boolean | LocationClusterDefaultArgs<ExtArgs>
    notifiedUsers?: boolean | Alert$notifiedUsersArgs<ExtArgs>
    _count?: boolean | AlertCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["alert"]>

  export type AlertSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    message?: boolean
    severity?: boolean
    clusterId?: boolean
    createdAt?: boolean
    cluster?: boolean | LocationClusterDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["alert"]>

  export type AlertSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    message?: boolean
    severity?: boolean
    clusterId?: boolean
    createdAt?: boolean
    cluster?: boolean | LocationClusterDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["alert"]>

  export type AlertSelectScalar = {
    id?: boolean
    message?: boolean
    severity?: boolean
    clusterId?: boolean
    createdAt?: boolean
  }

  export type AlertOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "message" | "severity" | "clusterId" | "createdAt", ExtArgs["result"]["alert"]>
  export type AlertInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cluster?: boolean | LocationClusterDefaultArgs<ExtArgs>
    notifiedUsers?: boolean | Alert$notifiedUsersArgs<ExtArgs>
    _count?: boolean | AlertCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AlertIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cluster?: boolean | LocationClusterDefaultArgs<ExtArgs>
  }
  export type AlertIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cluster?: boolean | LocationClusterDefaultArgs<ExtArgs>
  }

  export type $AlertPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Alert"
    objects: {
      cluster: Prisma.$LocationClusterPayload<ExtArgs>
      notifiedUsers: Prisma.$UserPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      message: string
      severity: $Enums.Severity
      clusterId: number
      createdAt: Date
    }, ExtArgs["result"]["alert"]>
    composites: {}
  }

  type AlertGetPayload<S extends boolean | null | undefined | AlertDefaultArgs> = $Result.GetResult<Prisma.$AlertPayload, S>

  type AlertCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AlertFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AlertCountAggregateInputType | true
    }

  export interface AlertDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Alert'], meta: { name: 'Alert' } }
    /**
     * Find zero or one Alert that matches the filter.
     * @param {AlertFindUniqueArgs} args - Arguments to find a Alert
     * @example
     * // Get one Alert
     * const alert = await prisma.alert.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AlertFindUniqueArgs>(args: SelectSubset<T, AlertFindUniqueArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Alert that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AlertFindUniqueOrThrowArgs} args - Arguments to find a Alert
     * @example
     * // Get one Alert
     * const alert = await prisma.alert.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AlertFindUniqueOrThrowArgs>(args: SelectSubset<T, AlertFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Alert that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertFindFirstArgs} args - Arguments to find a Alert
     * @example
     * // Get one Alert
     * const alert = await prisma.alert.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AlertFindFirstArgs>(args?: SelectSubset<T, AlertFindFirstArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Alert that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertFindFirstOrThrowArgs} args - Arguments to find a Alert
     * @example
     * // Get one Alert
     * const alert = await prisma.alert.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AlertFindFirstOrThrowArgs>(args?: SelectSubset<T, AlertFindFirstOrThrowArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Alerts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Alerts
     * const alerts = await prisma.alert.findMany()
     * 
     * // Get first 10 Alerts
     * const alerts = await prisma.alert.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const alertWithIdOnly = await prisma.alert.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AlertFindManyArgs>(args?: SelectSubset<T, AlertFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Alert.
     * @param {AlertCreateArgs} args - Arguments to create a Alert.
     * @example
     * // Create one Alert
     * const Alert = await prisma.alert.create({
     *   data: {
     *     // ... data to create a Alert
     *   }
     * })
     * 
     */
    create<T extends AlertCreateArgs>(args: SelectSubset<T, AlertCreateArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Alerts.
     * @param {AlertCreateManyArgs} args - Arguments to create many Alerts.
     * @example
     * // Create many Alerts
     * const alert = await prisma.alert.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AlertCreateManyArgs>(args?: SelectSubset<T, AlertCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Alerts and returns the data saved in the database.
     * @param {AlertCreateManyAndReturnArgs} args - Arguments to create many Alerts.
     * @example
     * // Create many Alerts
     * const alert = await prisma.alert.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Alerts and only return the `id`
     * const alertWithIdOnly = await prisma.alert.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AlertCreateManyAndReturnArgs>(args?: SelectSubset<T, AlertCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Alert.
     * @param {AlertDeleteArgs} args - Arguments to delete one Alert.
     * @example
     * // Delete one Alert
     * const Alert = await prisma.alert.delete({
     *   where: {
     *     // ... filter to delete one Alert
     *   }
     * })
     * 
     */
    delete<T extends AlertDeleteArgs>(args: SelectSubset<T, AlertDeleteArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Alert.
     * @param {AlertUpdateArgs} args - Arguments to update one Alert.
     * @example
     * // Update one Alert
     * const alert = await prisma.alert.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AlertUpdateArgs>(args: SelectSubset<T, AlertUpdateArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Alerts.
     * @param {AlertDeleteManyArgs} args - Arguments to filter Alerts to delete.
     * @example
     * // Delete a few Alerts
     * const { count } = await prisma.alert.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AlertDeleteManyArgs>(args?: SelectSubset<T, AlertDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Alerts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Alerts
     * const alert = await prisma.alert.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AlertUpdateManyArgs>(args: SelectSubset<T, AlertUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Alerts and returns the data updated in the database.
     * @param {AlertUpdateManyAndReturnArgs} args - Arguments to update many Alerts.
     * @example
     * // Update many Alerts
     * const alert = await prisma.alert.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Alerts and only return the `id`
     * const alertWithIdOnly = await prisma.alert.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AlertUpdateManyAndReturnArgs>(args: SelectSubset<T, AlertUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Alert.
     * @param {AlertUpsertArgs} args - Arguments to update or create a Alert.
     * @example
     * // Update or create a Alert
     * const alert = await prisma.alert.upsert({
     *   create: {
     *     // ... data to create a Alert
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Alert we want to update
     *   }
     * })
     */
    upsert<T extends AlertUpsertArgs>(args: SelectSubset<T, AlertUpsertArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Alerts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertCountArgs} args - Arguments to filter Alerts to count.
     * @example
     * // Count the number of Alerts
     * const count = await prisma.alert.count({
     *   where: {
     *     // ... the filter for the Alerts we want to count
     *   }
     * })
    **/
    count<T extends AlertCountArgs>(
      args?: Subset<T, AlertCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AlertCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Alert.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AlertAggregateArgs>(args: Subset<T, AlertAggregateArgs>): Prisma.PrismaPromise<GetAlertAggregateType<T>>

    /**
     * Group by Alert.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertGroupByArgs} args - Group by arguments.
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
      T extends AlertGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AlertGroupByArgs['orderBy'] }
        : { orderBy?: AlertGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AlertGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAlertGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Alert model
   */
  readonly fields: AlertFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Alert.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AlertClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    cluster<T extends LocationClusterDefaultArgs<ExtArgs> = {}>(args?: Subset<T, LocationClusterDefaultArgs<ExtArgs>>): Prisma__LocationClusterClient<$Result.GetResult<Prisma.$LocationClusterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    notifiedUsers<T extends Alert$notifiedUsersArgs<ExtArgs> = {}>(args?: Subset<T, Alert$notifiedUsersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Alert model
   */
  interface AlertFieldRefs {
    readonly id: FieldRef<"Alert", 'Int'>
    readonly message: FieldRef<"Alert", 'String'>
    readonly severity: FieldRef<"Alert", 'Severity'>
    readonly clusterId: FieldRef<"Alert", 'Int'>
    readonly createdAt: FieldRef<"Alert", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Alert findUnique
   */
  export type AlertFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter, which Alert to fetch.
     */
    where: AlertWhereUniqueInput
  }

  /**
   * Alert findUniqueOrThrow
   */
  export type AlertFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter, which Alert to fetch.
     */
    where: AlertWhereUniqueInput
  }

  /**
   * Alert findFirst
   */
  export type AlertFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter, which Alert to fetch.
     */
    where?: AlertWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Alerts to fetch.
     */
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Alerts.
     */
    cursor?: AlertWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Alerts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Alerts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Alerts.
     */
    distinct?: AlertScalarFieldEnum | AlertScalarFieldEnum[]
  }

  /**
   * Alert findFirstOrThrow
   */
  export type AlertFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter, which Alert to fetch.
     */
    where?: AlertWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Alerts to fetch.
     */
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Alerts.
     */
    cursor?: AlertWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Alerts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Alerts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Alerts.
     */
    distinct?: AlertScalarFieldEnum | AlertScalarFieldEnum[]
  }

  /**
   * Alert findMany
   */
  export type AlertFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter, which Alerts to fetch.
     */
    where?: AlertWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Alerts to fetch.
     */
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Alerts.
     */
    cursor?: AlertWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Alerts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Alerts.
     */
    skip?: number
    distinct?: AlertScalarFieldEnum | AlertScalarFieldEnum[]
  }

  /**
   * Alert create
   */
  export type AlertCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * The data needed to create a Alert.
     */
    data: XOR<AlertCreateInput, AlertUncheckedCreateInput>
  }

  /**
   * Alert createMany
   */
  export type AlertCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Alerts.
     */
    data: AlertCreateManyInput | AlertCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Alert createManyAndReturn
   */
  export type AlertCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * The data used to create many Alerts.
     */
    data: AlertCreateManyInput | AlertCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Alert update
   */
  export type AlertUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * The data needed to update a Alert.
     */
    data: XOR<AlertUpdateInput, AlertUncheckedUpdateInput>
    /**
     * Choose, which Alert to update.
     */
    where: AlertWhereUniqueInput
  }

  /**
   * Alert updateMany
   */
  export type AlertUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Alerts.
     */
    data: XOR<AlertUpdateManyMutationInput, AlertUncheckedUpdateManyInput>
    /**
     * Filter which Alerts to update
     */
    where?: AlertWhereInput
    /**
     * Limit how many Alerts to update.
     */
    limit?: number
  }

  /**
   * Alert updateManyAndReturn
   */
  export type AlertUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * The data used to update Alerts.
     */
    data: XOR<AlertUpdateManyMutationInput, AlertUncheckedUpdateManyInput>
    /**
     * Filter which Alerts to update
     */
    where?: AlertWhereInput
    /**
     * Limit how many Alerts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Alert upsert
   */
  export type AlertUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * The filter to search for the Alert to update in case it exists.
     */
    where: AlertWhereUniqueInput
    /**
     * In case the Alert found by the `where` argument doesn't exist, create a new Alert with this data.
     */
    create: XOR<AlertCreateInput, AlertUncheckedCreateInput>
    /**
     * In case the Alert was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AlertUpdateInput, AlertUncheckedUpdateInput>
  }

  /**
   * Alert delete
   */
  export type AlertDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter which Alert to delete.
     */
    where: AlertWhereUniqueInput
  }

  /**
   * Alert deleteMany
   */
  export type AlertDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Alerts to delete
     */
    where?: AlertWhereInput
    /**
     * Limit how many Alerts to delete.
     */
    limit?: number
  }

  /**
   * Alert.notifiedUsers
   */
  export type Alert$notifiedUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Alert without action
   */
  export type AlertDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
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


  export const UserScalarFieldEnum: {
    id: 'id',
    userCognitoId: 'userCognitoId',
    name: 'name',
    email: 'email',
    role: 'role',
    phone: 'phone',
    abhaId: 'abhaId',
    age: 'age',
    locationId: 'locationId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const LocationScalarFieldEnum: {
    id: 'id',
    address: 'address',
    city: 'city',
    state: 'state',
    country: 'country',
    clusterId: 'clusterId'
  };

  export type LocationScalarFieldEnum = (typeof LocationScalarFieldEnum)[keyof typeof LocationScalarFieldEnum]


  export const HealthReportScalarFieldEnum: {
    id: 'id',
    userCognitoId: 'userCognitoId',
    symptoms: 'symptoms',
    severity: 'severity',
    diseasePred: 'diseasePred',
    taste: 'taste',
    looks: 'looks',
    source: 'source',
    locationId: 'locationId',
    createdAt: 'createdAt'
  };

  export type HealthReportScalarFieldEnum = (typeof HealthReportScalarFieldEnum)[keyof typeof HealthReportScalarFieldEnum]


  export const WaterQualityReportScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    turbidity: 'turbidity',
    pHlevel: 'pHlevel',
    hardness: 'hardness',
    tds: 'tds',
    chloramines: 'chloramines',
    suflates: 'suflates',
    conductivity: 'conductivity',
    organicCarbon: 'organicCarbon',
    trihalomethanes: 'trihalomethanes',
    qualityPred: 'qualityPred',
    deviceId: 'deviceId',
    locationId: 'locationId',
    createdAt: 'createdAt'
  };

  export type WaterQualityReportScalarFieldEnum = (typeof WaterQualityReportScalarFieldEnum)[keyof typeof WaterQualityReportScalarFieldEnum]


  export const LocationClusterScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    createdAt: 'createdAt'
  };

  export type LocationClusterScalarFieldEnum = (typeof LocationClusterScalarFieldEnum)[keyof typeof LocationClusterScalarFieldEnum]


  export const AlertScalarFieldEnum: {
    id: 'id',
    message: 'message',
    severity: 'severity',
    clusterId: 'clusterId',
    createdAt: 'createdAt'
  };

  export type AlertScalarFieldEnum = (typeof AlertScalarFieldEnum)[keyof typeof AlertScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Role'
   */
  export type EnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role'>
    


  /**
   * Reference to a field of type 'Role[]'
   */
  export type ListEnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Disease'
   */
  export type EnumDiseaseFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Disease'>
    


  /**
   * Reference to a field of type 'Disease[]'
   */
  export type ListEnumDiseaseFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Disease[]'>
    


  /**
   * Reference to a field of type 'Severity'
   */
  export type EnumSeverityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Severity'>
    


  /**
   * Reference to a field of type 'Severity[]'
   */
  export type ListEnumSeverityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Severity[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    userCognitoId?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    role?: EnumRoleFilter<"User"> | $Enums.Role
    phone?: StringFilter<"User"> | string
    abhaId?: StringNullableFilter<"User"> | string | null
    age?: IntFilter<"User"> | number
    locationId?: IntFilter<"User"> | number
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    reports?: HealthReportListRelationFilter
    waterReports?: WaterQualityReportListRelationFilter
    location?: XOR<LocationNullableScalarRelationFilter, LocationWhereInput> | null
    alerts?: AlertListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    userCognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    abhaId?: SortOrderInput | SortOrder
    age?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    reports?: HealthReportOrderByRelationAggregateInput
    waterReports?: WaterQualityReportOrderByRelationAggregateInput
    location?: LocationOrderByWithRelationInput
    alerts?: AlertOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    userCognitoId?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    role?: EnumRoleFilter<"User"> | $Enums.Role
    phone?: StringFilter<"User"> | string
    abhaId?: StringNullableFilter<"User"> | string | null
    age?: IntFilter<"User"> | number
    locationId?: IntFilter<"User"> | number
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    reports?: HealthReportListRelationFilter
    waterReports?: WaterQualityReportListRelationFilter
    location?: XOR<LocationNullableScalarRelationFilter, LocationWhereInput> | null
    alerts?: AlertListRelationFilter
  }, "id" | "userCognitoId" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    userCognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    abhaId?: SortOrderInput | SortOrder
    age?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    userCognitoId?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    role?: EnumRoleWithAggregatesFilter<"User"> | $Enums.Role
    phone?: StringWithAggregatesFilter<"User"> | string
    abhaId?: StringNullableWithAggregatesFilter<"User"> | string | null
    age?: IntWithAggregatesFilter<"User"> | number
    locationId?: IntWithAggregatesFilter<"User"> | number
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type LocationWhereInput = {
    AND?: LocationWhereInput | LocationWhereInput[]
    OR?: LocationWhereInput[]
    NOT?: LocationWhereInput | LocationWhereInput[]
    id?: IntFilter<"Location"> | number
    address?: StringFilter<"Location"> | string
    city?: StringFilter<"Location"> | string
    state?: StringFilter<"Location"> | string
    country?: StringFilter<"Location"> | string
    clusterId?: IntNullableFilter<"Location"> | number | null
    HealthReport?: HealthReportListRelationFilter
    User?: UserListRelationFilter
    WaterQualityReport?: WaterQualityReportListRelationFilter
    cluster?: XOR<LocationClusterNullableScalarRelationFilter, LocationClusterWhereInput> | null
  }

  export type LocationOrderByWithRelationInput = {
    id?: SortOrder
    address?: SortOrder
    city?: SortOrder
    state?: SortOrder
    country?: SortOrder
    clusterId?: SortOrderInput | SortOrder
    HealthReport?: HealthReportOrderByRelationAggregateInput
    User?: UserOrderByRelationAggregateInput
    WaterQualityReport?: WaterQualityReportOrderByRelationAggregateInput
    cluster?: LocationClusterOrderByWithRelationInput
  }

  export type LocationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: LocationWhereInput | LocationWhereInput[]
    OR?: LocationWhereInput[]
    NOT?: LocationWhereInput | LocationWhereInput[]
    address?: StringFilter<"Location"> | string
    city?: StringFilter<"Location"> | string
    state?: StringFilter<"Location"> | string
    country?: StringFilter<"Location"> | string
    clusterId?: IntNullableFilter<"Location"> | number | null
    HealthReport?: HealthReportListRelationFilter
    User?: UserListRelationFilter
    WaterQualityReport?: WaterQualityReportListRelationFilter
    cluster?: XOR<LocationClusterNullableScalarRelationFilter, LocationClusterWhereInput> | null
  }, "id">

  export type LocationOrderByWithAggregationInput = {
    id?: SortOrder
    address?: SortOrder
    city?: SortOrder
    state?: SortOrder
    country?: SortOrder
    clusterId?: SortOrderInput | SortOrder
    _count?: LocationCountOrderByAggregateInput
    _avg?: LocationAvgOrderByAggregateInput
    _max?: LocationMaxOrderByAggregateInput
    _min?: LocationMinOrderByAggregateInput
    _sum?: LocationSumOrderByAggregateInput
  }

  export type LocationScalarWhereWithAggregatesInput = {
    AND?: LocationScalarWhereWithAggregatesInput | LocationScalarWhereWithAggregatesInput[]
    OR?: LocationScalarWhereWithAggregatesInput[]
    NOT?: LocationScalarWhereWithAggregatesInput | LocationScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Location"> | number
    address?: StringWithAggregatesFilter<"Location"> | string
    city?: StringWithAggregatesFilter<"Location"> | string
    state?: StringWithAggregatesFilter<"Location"> | string
    country?: StringWithAggregatesFilter<"Location"> | string
    clusterId?: IntNullableWithAggregatesFilter<"Location"> | number | null
  }

  export type HealthReportWhereInput = {
    AND?: HealthReportWhereInput | HealthReportWhereInput[]
    OR?: HealthReportWhereInput[]
    NOT?: HealthReportWhereInput | HealthReportWhereInput[]
    id?: IntFilter<"HealthReport"> | number
    userCognitoId?: StringFilter<"HealthReport"> | string
    symptoms?: StringNullableListFilter<"HealthReport">
    severity?: FloatFilter<"HealthReport"> | number
    diseasePred?: EnumDiseaseFilter<"HealthReport"> | $Enums.Disease
    taste?: StringFilter<"HealthReport"> | string
    looks?: StringFilter<"HealthReport"> | string
    source?: StringFilter<"HealthReport"> | string
    locationId?: IntFilter<"HealthReport"> | number
    createdAt?: DateTimeFilter<"HealthReport"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
  }

  export type HealthReportOrderByWithRelationInput = {
    id?: SortOrder
    userCognitoId?: SortOrder
    symptoms?: SortOrder
    severity?: SortOrder
    diseasePred?: SortOrder
    taste?: SortOrder
    looks?: SortOrder
    source?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
    location?: LocationOrderByWithRelationInput
  }

  export type HealthReportWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: HealthReportWhereInput | HealthReportWhereInput[]
    OR?: HealthReportWhereInput[]
    NOT?: HealthReportWhereInput | HealthReportWhereInput[]
    userCognitoId?: StringFilter<"HealthReport"> | string
    symptoms?: StringNullableListFilter<"HealthReport">
    severity?: FloatFilter<"HealthReport"> | number
    diseasePred?: EnumDiseaseFilter<"HealthReport"> | $Enums.Disease
    taste?: StringFilter<"HealthReport"> | string
    looks?: StringFilter<"HealthReport"> | string
    source?: StringFilter<"HealthReport"> | string
    locationId?: IntFilter<"HealthReport"> | number
    createdAt?: DateTimeFilter<"HealthReport"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
  }, "id">

  export type HealthReportOrderByWithAggregationInput = {
    id?: SortOrder
    userCognitoId?: SortOrder
    symptoms?: SortOrder
    severity?: SortOrder
    diseasePred?: SortOrder
    taste?: SortOrder
    looks?: SortOrder
    source?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    _count?: HealthReportCountOrderByAggregateInput
    _avg?: HealthReportAvgOrderByAggregateInput
    _max?: HealthReportMaxOrderByAggregateInput
    _min?: HealthReportMinOrderByAggregateInput
    _sum?: HealthReportSumOrderByAggregateInput
  }

  export type HealthReportScalarWhereWithAggregatesInput = {
    AND?: HealthReportScalarWhereWithAggregatesInput | HealthReportScalarWhereWithAggregatesInput[]
    OR?: HealthReportScalarWhereWithAggregatesInput[]
    NOT?: HealthReportScalarWhereWithAggregatesInput | HealthReportScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"HealthReport"> | number
    userCognitoId?: StringWithAggregatesFilter<"HealthReport"> | string
    symptoms?: StringNullableListFilter<"HealthReport">
    severity?: FloatWithAggregatesFilter<"HealthReport"> | number
    diseasePred?: EnumDiseaseWithAggregatesFilter<"HealthReport"> | $Enums.Disease
    taste?: StringWithAggregatesFilter<"HealthReport"> | string
    looks?: StringWithAggregatesFilter<"HealthReport"> | string
    source?: StringWithAggregatesFilter<"HealthReport"> | string
    locationId?: IntWithAggregatesFilter<"HealthReport"> | number
    createdAt?: DateTimeWithAggregatesFilter<"HealthReport"> | Date | string
  }

  export type WaterQualityReportWhereInput = {
    AND?: WaterQualityReportWhereInput | WaterQualityReportWhereInput[]
    OR?: WaterQualityReportWhereInput[]
    NOT?: WaterQualityReportWhereInput | WaterQualityReportWhereInput[]
    id?: IntFilter<"WaterQualityReport"> | number
    userId?: IntFilter<"WaterQualityReport"> | number
    turbidity?: FloatFilter<"WaterQualityReport"> | number
    pHlevel?: FloatFilter<"WaterQualityReport"> | number
    hardness?: FloatFilter<"WaterQualityReport"> | number
    tds?: FloatFilter<"WaterQualityReport"> | number
    chloramines?: FloatFilter<"WaterQualityReport"> | number
    suflates?: FloatFilter<"WaterQualityReport"> | number
    conductivity?: FloatFilter<"WaterQualityReport"> | number
    organicCarbon?: FloatFilter<"WaterQualityReport"> | number
    trihalomethanes?: FloatFilter<"WaterQualityReport"> | number
    qualityPred?: FloatFilter<"WaterQualityReport"> | number
    deviceId?: IntFilter<"WaterQualityReport"> | number
    locationId?: IntFilter<"WaterQualityReport"> | number
    createdAt?: DateTimeFilter<"WaterQualityReport"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
  }

  export type WaterQualityReportOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    turbidity?: SortOrder
    pHlevel?: SortOrder
    hardness?: SortOrder
    tds?: SortOrder
    chloramines?: SortOrder
    suflates?: SortOrder
    conductivity?: SortOrder
    organicCarbon?: SortOrder
    trihalomethanes?: SortOrder
    qualityPred?: SortOrder
    deviceId?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
    location?: LocationOrderByWithRelationInput
  }

  export type WaterQualityReportWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: WaterQualityReportWhereInput | WaterQualityReportWhereInput[]
    OR?: WaterQualityReportWhereInput[]
    NOT?: WaterQualityReportWhereInput | WaterQualityReportWhereInput[]
    userId?: IntFilter<"WaterQualityReport"> | number
    turbidity?: FloatFilter<"WaterQualityReport"> | number
    pHlevel?: FloatFilter<"WaterQualityReport"> | number
    hardness?: FloatFilter<"WaterQualityReport"> | number
    tds?: FloatFilter<"WaterQualityReport"> | number
    chloramines?: FloatFilter<"WaterQualityReport"> | number
    suflates?: FloatFilter<"WaterQualityReport"> | number
    conductivity?: FloatFilter<"WaterQualityReport"> | number
    organicCarbon?: FloatFilter<"WaterQualityReport"> | number
    trihalomethanes?: FloatFilter<"WaterQualityReport"> | number
    qualityPred?: FloatFilter<"WaterQualityReport"> | number
    deviceId?: IntFilter<"WaterQualityReport"> | number
    locationId?: IntFilter<"WaterQualityReport"> | number
    createdAt?: DateTimeFilter<"WaterQualityReport"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
  }, "id">

  export type WaterQualityReportOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    turbidity?: SortOrder
    pHlevel?: SortOrder
    hardness?: SortOrder
    tds?: SortOrder
    chloramines?: SortOrder
    suflates?: SortOrder
    conductivity?: SortOrder
    organicCarbon?: SortOrder
    trihalomethanes?: SortOrder
    qualityPred?: SortOrder
    deviceId?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    _count?: WaterQualityReportCountOrderByAggregateInput
    _avg?: WaterQualityReportAvgOrderByAggregateInput
    _max?: WaterQualityReportMaxOrderByAggregateInput
    _min?: WaterQualityReportMinOrderByAggregateInput
    _sum?: WaterQualityReportSumOrderByAggregateInput
  }

  export type WaterQualityReportScalarWhereWithAggregatesInput = {
    AND?: WaterQualityReportScalarWhereWithAggregatesInput | WaterQualityReportScalarWhereWithAggregatesInput[]
    OR?: WaterQualityReportScalarWhereWithAggregatesInput[]
    NOT?: WaterQualityReportScalarWhereWithAggregatesInput | WaterQualityReportScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"WaterQualityReport"> | number
    userId?: IntWithAggregatesFilter<"WaterQualityReport"> | number
    turbidity?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    pHlevel?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    hardness?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    tds?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    chloramines?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    suflates?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    conductivity?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    organicCarbon?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    trihalomethanes?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    qualityPred?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    deviceId?: IntWithAggregatesFilter<"WaterQualityReport"> | number
    locationId?: IntWithAggregatesFilter<"WaterQualityReport"> | number
    createdAt?: DateTimeWithAggregatesFilter<"WaterQualityReport"> | Date | string
  }

  export type LocationClusterWhereInput = {
    AND?: LocationClusterWhereInput | LocationClusterWhereInput[]
    OR?: LocationClusterWhereInput[]
    NOT?: LocationClusterWhereInput | LocationClusterWhereInput[]
    id?: IntFilter<"LocationCluster"> | number
    name?: StringFilter<"LocationCluster"> | string
    description?: StringFilter<"LocationCluster"> | string
    createdAt?: DateTimeFilter<"LocationCluster"> | Date | string
    locations?: LocationListRelationFilter
    alerts?: AlertListRelationFilter
  }

  export type LocationClusterOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    locations?: LocationOrderByRelationAggregateInput
    alerts?: AlertOrderByRelationAggregateInput
  }

  export type LocationClusterWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: LocationClusterWhereInput | LocationClusterWhereInput[]
    OR?: LocationClusterWhereInput[]
    NOT?: LocationClusterWhereInput | LocationClusterWhereInput[]
    name?: StringFilter<"LocationCluster"> | string
    description?: StringFilter<"LocationCluster"> | string
    createdAt?: DateTimeFilter<"LocationCluster"> | Date | string
    locations?: LocationListRelationFilter
    alerts?: AlertListRelationFilter
  }, "id">

  export type LocationClusterOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    _count?: LocationClusterCountOrderByAggregateInput
    _avg?: LocationClusterAvgOrderByAggregateInput
    _max?: LocationClusterMaxOrderByAggregateInput
    _min?: LocationClusterMinOrderByAggregateInput
    _sum?: LocationClusterSumOrderByAggregateInput
  }

  export type LocationClusterScalarWhereWithAggregatesInput = {
    AND?: LocationClusterScalarWhereWithAggregatesInput | LocationClusterScalarWhereWithAggregatesInput[]
    OR?: LocationClusterScalarWhereWithAggregatesInput[]
    NOT?: LocationClusterScalarWhereWithAggregatesInput | LocationClusterScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"LocationCluster"> | number
    name?: StringWithAggregatesFilter<"LocationCluster"> | string
    description?: StringWithAggregatesFilter<"LocationCluster"> | string
    createdAt?: DateTimeWithAggregatesFilter<"LocationCluster"> | Date | string
  }

  export type AlertWhereInput = {
    AND?: AlertWhereInput | AlertWhereInput[]
    OR?: AlertWhereInput[]
    NOT?: AlertWhereInput | AlertWhereInput[]
    id?: IntFilter<"Alert"> | number
    message?: StringFilter<"Alert"> | string
    severity?: EnumSeverityFilter<"Alert"> | $Enums.Severity
    clusterId?: IntFilter<"Alert"> | number
    createdAt?: DateTimeFilter<"Alert"> | Date | string
    cluster?: XOR<LocationClusterScalarRelationFilter, LocationClusterWhereInput>
    notifiedUsers?: UserListRelationFilter
  }

  export type AlertOrderByWithRelationInput = {
    id?: SortOrder
    message?: SortOrder
    severity?: SortOrder
    clusterId?: SortOrder
    createdAt?: SortOrder
    cluster?: LocationClusterOrderByWithRelationInput
    notifiedUsers?: UserOrderByRelationAggregateInput
  }

  export type AlertWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: AlertWhereInput | AlertWhereInput[]
    OR?: AlertWhereInput[]
    NOT?: AlertWhereInput | AlertWhereInput[]
    message?: StringFilter<"Alert"> | string
    severity?: EnumSeverityFilter<"Alert"> | $Enums.Severity
    clusterId?: IntFilter<"Alert"> | number
    createdAt?: DateTimeFilter<"Alert"> | Date | string
    cluster?: XOR<LocationClusterScalarRelationFilter, LocationClusterWhereInput>
    notifiedUsers?: UserListRelationFilter
  }, "id">

  export type AlertOrderByWithAggregationInput = {
    id?: SortOrder
    message?: SortOrder
    severity?: SortOrder
    clusterId?: SortOrder
    createdAt?: SortOrder
    _count?: AlertCountOrderByAggregateInput
    _avg?: AlertAvgOrderByAggregateInput
    _max?: AlertMaxOrderByAggregateInput
    _min?: AlertMinOrderByAggregateInput
    _sum?: AlertSumOrderByAggregateInput
  }

  export type AlertScalarWhereWithAggregatesInput = {
    AND?: AlertScalarWhereWithAggregatesInput | AlertScalarWhereWithAggregatesInput[]
    OR?: AlertScalarWhereWithAggregatesInput[]
    NOT?: AlertScalarWhereWithAggregatesInput | AlertScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Alert"> | number
    message?: StringWithAggregatesFilter<"Alert"> | string
    severity?: EnumSeverityWithAggregatesFilter<"Alert"> | $Enums.Severity
    clusterId?: IntWithAggregatesFilter<"Alert"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Alert"> | Date | string
  }

  export type UserCreateInput = {
    userCognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    abhaId?: string | null
    age: number
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportCreateNestedManyWithoutUserInput
    waterReports?: WaterQualityReportCreateNestedManyWithoutUserInput
    location?: LocationCreateNestedOneWithoutUserInput
    alerts?: AlertCreateNestedManyWithoutNotifiedUsersInput
  }

  export type UserUncheckedCreateInput = {
    id?: number
    userCognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    abhaId?: string | null
    age: number
    locationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportUncheckedCreateNestedManyWithoutUserInput
    waterReports?: WaterQualityReportUncheckedCreateNestedManyWithoutUserInput
    alerts?: AlertUncheckedCreateNestedManyWithoutNotifiedUsersInput
  }

  export type UserUpdateInput = {
    userCognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportUpdateManyWithoutUserNestedInput
    waterReports?: WaterQualityReportUpdateManyWithoutUserNestedInput
    location?: LocationUpdateOneWithoutUserNestedInput
    alerts?: AlertUpdateManyWithoutNotifiedUsersNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userCognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportUncheckedUpdateManyWithoutUserNestedInput
    waterReports?: WaterQualityReportUncheckedUpdateManyWithoutUserNestedInput
    alerts?: AlertUncheckedUpdateManyWithoutNotifiedUsersNestedInput
  }

  export type UserCreateManyInput = {
    id?: number
    userCognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    abhaId?: string | null
    age: number
    locationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    userCognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userCognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LocationUpdateInput = {
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    HealthReport?: HealthReportUpdateManyWithoutLocationNestedInput
    User?: UserUpdateManyWithoutLocationNestedInput
    WaterQualityReport?: WaterQualityReportUpdateManyWithoutLocationNestedInput
    cluster?: LocationClusterUpdateOneWithoutLocationsNestedInput
  }

  export type LocationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    clusterId?: NullableIntFieldUpdateOperationsInput | number | null
    HealthReport?: HealthReportUncheckedUpdateManyWithoutLocationNestedInput
    User?: UserUncheckedUpdateManyWithoutLocationNestedInput
    WaterQualityReport?: WaterQualityReportUncheckedUpdateManyWithoutLocationNestedInput
  }

  export type LocationUpdateManyMutationInput = {
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
  }

  export type LocationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    clusterId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type HealthReportCreateInput = {
    symptoms?: HealthReportCreatesymptomsInput | string[]
    severity: number
    diseasePred: $Enums.Disease
    taste: string
    looks: string
    source: string
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutReportsInput
    location: LocationCreateNestedOneWithoutHealthReportInput
  }

  export type HealthReportUncheckedCreateInput = {
    id?: number
    userCognitoId: string
    symptoms?: HealthReportCreatesymptomsInput | string[]
    severity: number
    diseasePred: $Enums.Disease
    taste: string
    looks: string
    source: string
    locationId: number
    createdAt?: Date | string
  }

  export type HealthReportUpdateInput = {
    symptoms?: HealthReportUpdatesymptomsInput | string[]
    severity?: FloatFieldUpdateOperationsInput | number
    diseasePred?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    taste?: StringFieldUpdateOperationsInput | string
    looks?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutReportsNestedInput
    location?: LocationUpdateOneRequiredWithoutHealthReportNestedInput
  }

  export type HealthReportUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userCognitoId?: StringFieldUpdateOperationsInput | string
    symptoms?: HealthReportUpdatesymptomsInput | string[]
    severity?: FloatFieldUpdateOperationsInput | number
    diseasePred?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    taste?: StringFieldUpdateOperationsInput | string
    looks?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportCreateManyInput = {
    id?: number
    userCognitoId: string
    symptoms?: HealthReportCreatesymptomsInput | string[]
    severity: number
    diseasePred: $Enums.Disease
    taste: string
    looks: string
    source: string
    locationId: number
    createdAt?: Date | string
  }

  export type HealthReportUpdateManyMutationInput = {
    symptoms?: HealthReportUpdatesymptomsInput | string[]
    severity?: FloatFieldUpdateOperationsInput | number
    diseasePred?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    taste?: StringFieldUpdateOperationsInput | string
    looks?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userCognitoId?: StringFieldUpdateOperationsInput | string
    symptoms?: HealthReportUpdatesymptomsInput | string[]
    severity?: FloatFieldUpdateOperationsInput | number
    diseasePred?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    taste?: StringFieldUpdateOperationsInput | string
    looks?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportCreateInput = {
    turbidity: number
    pHlevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    qualityPred: number
    deviceId: number
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutWaterReportsInput
    location: LocationCreateNestedOneWithoutWaterQualityReportInput
  }

  export type WaterQualityReportUncheckedCreateInput = {
    id?: number
    userId: number
    turbidity: number
    pHlevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    qualityPred: number
    deviceId: number
    locationId: number
    createdAt?: Date | string
  }

  export type WaterQualityReportUpdateInput = {
    turbidity?: FloatFieldUpdateOperationsInput | number
    pHlevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    qualityPred?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutWaterReportsNestedInput
    location?: LocationUpdateOneRequiredWithoutWaterQualityReportNestedInput
  }

  export type WaterQualityReportUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    turbidity?: FloatFieldUpdateOperationsInput | number
    pHlevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    qualityPred?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportCreateManyInput = {
    id?: number
    userId: number
    turbidity: number
    pHlevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    qualityPred: number
    deviceId: number
    locationId: number
    createdAt?: Date | string
  }

  export type WaterQualityReportUpdateManyMutationInput = {
    turbidity?: FloatFieldUpdateOperationsInput | number
    pHlevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    qualityPred?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    turbidity?: FloatFieldUpdateOperationsInput | number
    pHlevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    qualityPred?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LocationClusterCreateInput = {
    name: string
    description: string
    createdAt?: Date | string
    locations?: LocationCreateNestedManyWithoutClusterInput
    alerts?: AlertCreateNestedManyWithoutClusterInput
  }

  export type LocationClusterUncheckedCreateInput = {
    id?: number
    name: string
    description: string
    createdAt?: Date | string
    locations?: LocationUncheckedCreateNestedManyWithoutClusterInput
    alerts?: AlertUncheckedCreateNestedManyWithoutClusterInput
  }

  export type LocationClusterUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    locations?: LocationUpdateManyWithoutClusterNestedInput
    alerts?: AlertUpdateManyWithoutClusterNestedInput
  }

  export type LocationClusterUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    locations?: LocationUncheckedUpdateManyWithoutClusterNestedInput
    alerts?: AlertUncheckedUpdateManyWithoutClusterNestedInput
  }

  export type LocationClusterCreateManyInput = {
    id?: number
    name: string
    description: string
    createdAt?: Date | string
  }

  export type LocationClusterUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LocationClusterUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertCreateInput = {
    message: string
    severity: $Enums.Severity
    createdAt?: Date | string
    cluster: LocationClusterCreateNestedOneWithoutAlertsInput
    notifiedUsers?: UserCreateNestedManyWithoutAlertsInput
  }

  export type AlertUncheckedCreateInput = {
    id?: number
    message: string
    severity: $Enums.Severity
    clusterId: number
    createdAt?: Date | string
    notifiedUsers?: UserUncheckedCreateNestedManyWithoutAlertsInput
  }

  export type AlertUpdateInput = {
    message?: StringFieldUpdateOperationsInput | string
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cluster?: LocationClusterUpdateOneRequiredWithoutAlertsNestedInput
    notifiedUsers?: UserUpdateManyWithoutAlertsNestedInput
  }

  export type AlertUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    message?: StringFieldUpdateOperationsInput | string
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
    clusterId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notifiedUsers?: UserUncheckedUpdateManyWithoutAlertsNestedInput
  }

  export type AlertCreateManyInput = {
    id?: number
    message: string
    severity: $Enums.Severity
    clusterId: number
    createdAt?: Date | string
  }

  export type AlertUpdateManyMutationInput = {
    message?: StringFieldUpdateOperationsInput | string
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    message?: StringFieldUpdateOperationsInput | string
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
    clusterId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type EnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type HealthReportListRelationFilter = {
    every?: HealthReportWhereInput
    some?: HealthReportWhereInput
    none?: HealthReportWhereInput
  }

  export type WaterQualityReportListRelationFilter = {
    every?: WaterQualityReportWhereInput
    some?: WaterQualityReportWhereInput
    none?: WaterQualityReportWhereInput
  }

  export type LocationNullableScalarRelationFilter = {
    is?: LocationWhereInput | null
    isNot?: LocationWhereInput | null
  }

  export type AlertListRelationFilter = {
    every?: AlertWhereInput
    some?: AlertWhereInput
    none?: AlertWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type HealthReportOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WaterQualityReportOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AlertOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    userCognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    abhaId?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    userCognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    abhaId?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    userCognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    abhaId?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type EnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type UserListRelationFilter = {
    every?: UserWhereInput
    some?: UserWhereInput
    none?: UserWhereInput
  }

  export type LocationClusterNullableScalarRelationFilter = {
    is?: LocationClusterWhereInput | null
    isNot?: LocationClusterWhereInput | null
  }

  export type UserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LocationCountOrderByAggregateInput = {
    id?: SortOrder
    address?: SortOrder
    city?: SortOrder
    state?: SortOrder
    country?: SortOrder
    clusterId?: SortOrder
  }

  export type LocationAvgOrderByAggregateInput = {
    id?: SortOrder
    clusterId?: SortOrder
  }

  export type LocationMaxOrderByAggregateInput = {
    id?: SortOrder
    address?: SortOrder
    city?: SortOrder
    state?: SortOrder
    country?: SortOrder
    clusterId?: SortOrder
  }

  export type LocationMinOrderByAggregateInput = {
    id?: SortOrder
    address?: SortOrder
    city?: SortOrder
    state?: SortOrder
    country?: SortOrder
    clusterId?: SortOrder
  }

  export type LocationSumOrderByAggregateInput = {
    id?: SortOrder
    clusterId?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type EnumDiseaseFilter<$PrismaModel = never> = {
    equals?: $Enums.Disease | EnumDiseaseFieldRefInput<$PrismaModel>
    in?: $Enums.Disease[] | ListEnumDiseaseFieldRefInput<$PrismaModel>
    notIn?: $Enums.Disease[] | ListEnumDiseaseFieldRefInput<$PrismaModel>
    not?: NestedEnumDiseaseFilter<$PrismaModel> | $Enums.Disease
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type LocationScalarRelationFilter = {
    is?: LocationWhereInput
    isNot?: LocationWhereInput
  }

  export type HealthReportCountOrderByAggregateInput = {
    id?: SortOrder
    userCognitoId?: SortOrder
    symptoms?: SortOrder
    severity?: SortOrder
    diseasePred?: SortOrder
    taste?: SortOrder
    looks?: SortOrder
    source?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
  }

  export type HealthReportAvgOrderByAggregateInput = {
    id?: SortOrder
    severity?: SortOrder
    locationId?: SortOrder
  }

  export type HealthReportMaxOrderByAggregateInput = {
    id?: SortOrder
    userCognitoId?: SortOrder
    severity?: SortOrder
    diseasePred?: SortOrder
    taste?: SortOrder
    looks?: SortOrder
    source?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
  }

  export type HealthReportMinOrderByAggregateInput = {
    id?: SortOrder
    userCognitoId?: SortOrder
    severity?: SortOrder
    diseasePred?: SortOrder
    taste?: SortOrder
    looks?: SortOrder
    source?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
  }

  export type HealthReportSumOrderByAggregateInput = {
    id?: SortOrder
    severity?: SortOrder
    locationId?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type EnumDiseaseWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Disease | EnumDiseaseFieldRefInput<$PrismaModel>
    in?: $Enums.Disease[] | ListEnumDiseaseFieldRefInput<$PrismaModel>
    notIn?: $Enums.Disease[] | ListEnumDiseaseFieldRefInput<$PrismaModel>
    not?: NestedEnumDiseaseWithAggregatesFilter<$PrismaModel> | $Enums.Disease
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDiseaseFilter<$PrismaModel>
    _max?: NestedEnumDiseaseFilter<$PrismaModel>
  }

  export type WaterQualityReportCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    turbidity?: SortOrder
    pHlevel?: SortOrder
    hardness?: SortOrder
    tds?: SortOrder
    chloramines?: SortOrder
    suflates?: SortOrder
    conductivity?: SortOrder
    organicCarbon?: SortOrder
    trihalomethanes?: SortOrder
    qualityPred?: SortOrder
    deviceId?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
  }

  export type WaterQualityReportAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    turbidity?: SortOrder
    pHlevel?: SortOrder
    hardness?: SortOrder
    tds?: SortOrder
    chloramines?: SortOrder
    suflates?: SortOrder
    conductivity?: SortOrder
    organicCarbon?: SortOrder
    trihalomethanes?: SortOrder
    qualityPred?: SortOrder
    deviceId?: SortOrder
    locationId?: SortOrder
  }

  export type WaterQualityReportMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    turbidity?: SortOrder
    pHlevel?: SortOrder
    hardness?: SortOrder
    tds?: SortOrder
    chloramines?: SortOrder
    suflates?: SortOrder
    conductivity?: SortOrder
    organicCarbon?: SortOrder
    trihalomethanes?: SortOrder
    qualityPred?: SortOrder
    deviceId?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
  }

  export type WaterQualityReportMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    turbidity?: SortOrder
    pHlevel?: SortOrder
    hardness?: SortOrder
    tds?: SortOrder
    chloramines?: SortOrder
    suflates?: SortOrder
    conductivity?: SortOrder
    organicCarbon?: SortOrder
    trihalomethanes?: SortOrder
    qualityPred?: SortOrder
    deviceId?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
  }

  export type WaterQualityReportSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    turbidity?: SortOrder
    pHlevel?: SortOrder
    hardness?: SortOrder
    tds?: SortOrder
    chloramines?: SortOrder
    suflates?: SortOrder
    conductivity?: SortOrder
    organicCarbon?: SortOrder
    trihalomethanes?: SortOrder
    qualityPred?: SortOrder
    deviceId?: SortOrder
    locationId?: SortOrder
  }

  export type LocationListRelationFilter = {
    every?: LocationWhereInput
    some?: LocationWhereInput
    none?: LocationWhereInput
  }

  export type LocationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LocationClusterCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type LocationClusterAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type LocationClusterMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type LocationClusterMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type LocationClusterSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type EnumSeverityFilter<$PrismaModel = never> = {
    equals?: $Enums.Severity | EnumSeverityFieldRefInput<$PrismaModel>
    in?: $Enums.Severity[] | ListEnumSeverityFieldRefInput<$PrismaModel>
    notIn?: $Enums.Severity[] | ListEnumSeverityFieldRefInput<$PrismaModel>
    not?: NestedEnumSeverityFilter<$PrismaModel> | $Enums.Severity
  }

  export type LocationClusterScalarRelationFilter = {
    is?: LocationClusterWhereInput
    isNot?: LocationClusterWhereInput
  }

  export type AlertCountOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    severity?: SortOrder
    clusterId?: SortOrder
    createdAt?: SortOrder
  }

  export type AlertAvgOrderByAggregateInput = {
    id?: SortOrder
    clusterId?: SortOrder
  }

  export type AlertMaxOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    severity?: SortOrder
    clusterId?: SortOrder
    createdAt?: SortOrder
  }

  export type AlertMinOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    severity?: SortOrder
    clusterId?: SortOrder
    createdAt?: SortOrder
  }

  export type AlertSumOrderByAggregateInput = {
    id?: SortOrder
    clusterId?: SortOrder
  }

  export type EnumSeverityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Severity | EnumSeverityFieldRefInput<$PrismaModel>
    in?: $Enums.Severity[] | ListEnumSeverityFieldRefInput<$PrismaModel>
    notIn?: $Enums.Severity[] | ListEnumSeverityFieldRefInput<$PrismaModel>
    not?: NestedEnumSeverityWithAggregatesFilter<$PrismaModel> | $Enums.Severity
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSeverityFilter<$PrismaModel>
    _max?: NestedEnumSeverityFilter<$PrismaModel>
  }

  export type HealthReportCreateNestedManyWithoutUserInput = {
    create?: XOR<HealthReportCreateWithoutUserInput, HealthReportUncheckedCreateWithoutUserInput> | HealthReportCreateWithoutUserInput[] | HealthReportUncheckedCreateWithoutUserInput[]
    connectOrCreate?: HealthReportCreateOrConnectWithoutUserInput | HealthReportCreateOrConnectWithoutUserInput[]
    createMany?: HealthReportCreateManyUserInputEnvelope
    connect?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
  }

  export type WaterQualityReportCreateNestedManyWithoutUserInput = {
    create?: XOR<WaterQualityReportCreateWithoutUserInput, WaterQualityReportUncheckedCreateWithoutUserInput> | WaterQualityReportCreateWithoutUserInput[] | WaterQualityReportUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutUserInput | WaterQualityReportCreateOrConnectWithoutUserInput[]
    createMany?: WaterQualityReportCreateManyUserInputEnvelope
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
  }

  export type LocationCreateNestedOneWithoutUserInput = {
    connect?: LocationWhereUniqueInput
  }

  export type AlertCreateNestedManyWithoutNotifiedUsersInput = {
    create?: XOR<AlertCreateWithoutNotifiedUsersInput, AlertUncheckedCreateWithoutNotifiedUsersInput> | AlertCreateWithoutNotifiedUsersInput[] | AlertUncheckedCreateWithoutNotifiedUsersInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutNotifiedUsersInput | AlertCreateOrConnectWithoutNotifiedUsersInput[]
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
  }

  export type HealthReportUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<HealthReportCreateWithoutUserInput, HealthReportUncheckedCreateWithoutUserInput> | HealthReportCreateWithoutUserInput[] | HealthReportUncheckedCreateWithoutUserInput[]
    connectOrCreate?: HealthReportCreateOrConnectWithoutUserInput | HealthReportCreateOrConnectWithoutUserInput[]
    createMany?: HealthReportCreateManyUserInputEnvelope
    connect?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
  }

  export type WaterQualityReportUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<WaterQualityReportCreateWithoutUserInput, WaterQualityReportUncheckedCreateWithoutUserInput> | WaterQualityReportCreateWithoutUserInput[] | WaterQualityReportUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutUserInput | WaterQualityReportCreateOrConnectWithoutUserInput[]
    createMany?: WaterQualityReportCreateManyUserInputEnvelope
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
  }

  export type AlertUncheckedCreateNestedManyWithoutNotifiedUsersInput = {
    create?: XOR<AlertCreateWithoutNotifiedUsersInput, AlertUncheckedCreateWithoutNotifiedUsersInput> | AlertCreateWithoutNotifiedUsersInput[] | AlertUncheckedCreateWithoutNotifiedUsersInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutNotifiedUsersInput | AlertCreateOrConnectWithoutNotifiedUsersInput[]
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type HealthReportUpdateManyWithoutUserNestedInput = {
    create?: XOR<HealthReportCreateWithoutUserInput, HealthReportUncheckedCreateWithoutUserInput> | HealthReportCreateWithoutUserInput[] | HealthReportUncheckedCreateWithoutUserInput[]
    connectOrCreate?: HealthReportCreateOrConnectWithoutUserInput | HealthReportCreateOrConnectWithoutUserInput[]
    upsert?: HealthReportUpsertWithWhereUniqueWithoutUserInput | HealthReportUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: HealthReportCreateManyUserInputEnvelope
    set?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
    disconnect?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
    delete?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
    connect?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
    update?: HealthReportUpdateWithWhereUniqueWithoutUserInput | HealthReportUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: HealthReportUpdateManyWithWhereWithoutUserInput | HealthReportUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: HealthReportScalarWhereInput | HealthReportScalarWhereInput[]
  }

  export type WaterQualityReportUpdateManyWithoutUserNestedInput = {
    create?: XOR<WaterQualityReportCreateWithoutUserInput, WaterQualityReportUncheckedCreateWithoutUserInput> | WaterQualityReportCreateWithoutUserInput[] | WaterQualityReportUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutUserInput | WaterQualityReportCreateOrConnectWithoutUserInput[]
    upsert?: WaterQualityReportUpsertWithWhereUniqueWithoutUserInput | WaterQualityReportUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: WaterQualityReportCreateManyUserInputEnvelope
    set?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    disconnect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    delete?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    update?: WaterQualityReportUpdateWithWhereUniqueWithoutUserInput | WaterQualityReportUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: WaterQualityReportUpdateManyWithWhereWithoutUserInput | WaterQualityReportUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: WaterQualityReportScalarWhereInput | WaterQualityReportScalarWhereInput[]
  }

  export type LocationUpdateOneWithoutUserNestedInput = {
    disconnect?: LocationWhereInput | boolean
    delete?: LocationWhereInput | boolean
    connect?: LocationWhereUniqueInput
    update?: XOR<XOR<LocationUpdateToOneWithWhereWithoutUserInput, LocationUpdateWithoutUserInput>, LocationUncheckedUpdateWithoutUserInput>
  }

  export type AlertUpdateManyWithoutNotifiedUsersNestedInput = {
    create?: XOR<AlertCreateWithoutNotifiedUsersInput, AlertUncheckedCreateWithoutNotifiedUsersInput> | AlertCreateWithoutNotifiedUsersInput[] | AlertUncheckedCreateWithoutNotifiedUsersInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutNotifiedUsersInput | AlertCreateOrConnectWithoutNotifiedUsersInput[]
    upsert?: AlertUpsertWithWhereUniqueWithoutNotifiedUsersInput | AlertUpsertWithWhereUniqueWithoutNotifiedUsersInput[]
    set?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    disconnect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    delete?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    update?: AlertUpdateWithWhereUniqueWithoutNotifiedUsersInput | AlertUpdateWithWhereUniqueWithoutNotifiedUsersInput[]
    updateMany?: AlertUpdateManyWithWhereWithoutNotifiedUsersInput | AlertUpdateManyWithWhereWithoutNotifiedUsersInput[]
    deleteMany?: AlertScalarWhereInput | AlertScalarWhereInput[]
  }

  export type HealthReportUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<HealthReportCreateWithoutUserInput, HealthReportUncheckedCreateWithoutUserInput> | HealthReportCreateWithoutUserInput[] | HealthReportUncheckedCreateWithoutUserInput[]
    connectOrCreate?: HealthReportCreateOrConnectWithoutUserInput | HealthReportCreateOrConnectWithoutUserInput[]
    upsert?: HealthReportUpsertWithWhereUniqueWithoutUserInput | HealthReportUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: HealthReportCreateManyUserInputEnvelope
    set?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
    disconnect?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
    delete?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
    connect?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
    update?: HealthReportUpdateWithWhereUniqueWithoutUserInput | HealthReportUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: HealthReportUpdateManyWithWhereWithoutUserInput | HealthReportUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: HealthReportScalarWhereInput | HealthReportScalarWhereInput[]
  }

  export type WaterQualityReportUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<WaterQualityReportCreateWithoutUserInput, WaterQualityReportUncheckedCreateWithoutUserInput> | WaterQualityReportCreateWithoutUserInput[] | WaterQualityReportUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutUserInput | WaterQualityReportCreateOrConnectWithoutUserInput[]
    upsert?: WaterQualityReportUpsertWithWhereUniqueWithoutUserInput | WaterQualityReportUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: WaterQualityReportCreateManyUserInputEnvelope
    set?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    disconnect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    delete?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    update?: WaterQualityReportUpdateWithWhereUniqueWithoutUserInput | WaterQualityReportUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: WaterQualityReportUpdateManyWithWhereWithoutUserInput | WaterQualityReportUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: WaterQualityReportScalarWhereInput | WaterQualityReportScalarWhereInput[]
  }

  export type AlertUncheckedUpdateManyWithoutNotifiedUsersNestedInput = {
    create?: XOR<AlertCreateWithoutNotifiedUsersInput, AlertUncheckedCreateWithoutNotifiedUsersInput> | AlertCreateWithoutNotifiedUsersInput[] | AlertUncheckedCreateWithoutNotifiedUsersInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutNotifiedUsersInput | AlertCreateOrConnectWithoutNotifiedUsersInput[]
    upsert?: AlertUpsertWithWhereUniqueWithoutNotifiedUsersInput | AlertUpsertWithWhereUniqueWithoutNotifiedUsersInput[]
    set?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    disconnect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    delete?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    update?: AlertUpdateWithWhereUniqueWithoutNotifiedUsersInput | AlertUpdateWithWhereUniqueWithoutNotifiedUsersInput[]
    updateMany?: AlertUpdateManyWithWhereWithoutNotifiedUsersInput | AlertUpdateManyWithWhereWithoutNotifiedUsersInput[]
    deleteMany?: AlertScalarWhereInput | AlertScalarWhereInput[]
  }

  export type HealthReportUpdateManyWithoutLocationNestedInput = {
    create?: XOR<HealthReportCreateWithoutLocationInput, HealthReportUncheckedCreateWithoutLocationInput> | HealthReportCreateWithoutLocationInput[] | HealthReportUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: HealthReportCreateOrConnectWithoutLocationInput | HealthReportCreateOrConnectWithoutLocationInput[]
    upsert?: HealthReportUpsertWithWhereUniqueWithoutLocationInput | HealthReportUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: HealthReportCreateManyLocationInputEnvelope
    set?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
    disconnect?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
    delete?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
    connect?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
    update?: HealthReportUpdateWithWhereUniqueWithoutLocationInput | HealthReportUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: HealthReportUpdateManyWithWhereWithoutLocationInput | HealthReportUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: HealthReportScalarWhereInput | HealthReportScalarWhereInput[]
  }

  export type UserUpdateManyWithoutLocationNestedInput = {
    create?: XOR<UserCreateWithoutLocationInput, UserUncheckedCreateWithoutLocationInput> | UserCreateWithoutLocationInput[] | UserUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: UserCreateOrConnectWithoutLocationInput | UserCreateOrConnectWithoutLocationInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutLocationInput | UserUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: UserCreateManyLocationInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutLocationInput | UserUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: UserUpdateManyWithWhereWithoutLocationInput | UserUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type WaterQualityReportUpdateManyWithoutLocationNestedInput = {
    create?: XOR<WaterQualityReportCreateWithoutLocationInput, WaterQualityReportUncheckedCreateWithoutLocationInput> | WaterQualityReportCreateWithoutLocationInput[] | WaterQualityReportUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutLocationInput | WaterQualityReportCreateOrConnectWithoutLocationInput[]
    upsert?: WaterQualityReportUpsertWithWhereUniqueWithoutLocationInput | WaterQualityReportUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: WaterQualityReportCreateManyLocationInputEnvelope
    set?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    disconnect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    delete?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    update?: WaterQualityReportUpdateWithWhereUniqueWithoutLocationInput | WaterQualityReportUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: WaterQualityReportUpdateManyWithWhereWithoutLocationInput | WaterQualityReportUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: WaterQualityReportScalarWhereInput | WaterQualityReportScalarWhereInput[]
  }

  export type LocationClusterUpdateOneWithoutLocationsNestedInput = {
    create?: XOR<LocationClusterCreateWithoutLocationsInput, LocationClusterUncheckedCreateWithoutLocationsInput>
    connectOrCreate?: LocationClusterCreateOrConnectWithoutLocationsInput
    upsert?: LocationClusterUpsertWithoutLocationsInput
    disconnect?: LocationClusterWhereInput | boolean
    delete?: LocationClusterWhereInput | boolean
    connect?: LocationClusterWhereUniqueInput
    update?: XOR<XOR<LocationClusterUpdateToOneWithWhereWithoutLocationsInput, LocationClusterUpdateWithoutLocationsInput>, LocationClusterUncheckedUpdateWithoutLocationsInput>
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type HealthReportUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: XOR<HealthReportCreateWithoutLocationInput, HealthReportUncheckedCreateWithoutLocationInput> | HealthReportCreateWithoutLocationInput[] | HealthReportUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: HealthReportCreateOrConnectWithoutLocationInput | HealthReportCreateOrConnectWithoutLocationInput[]
    upsert?: HealthReportUpsertWithWhereUniqueWithoutLocationInput | HealthReportUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: HealthReportCreateManyLocationInputEnvelope
    set?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
    disconnect?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
    delete?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
    connect?: HealthReportWhereUniqueInput | HealthReportWhereUniqueInput[]
    update?: HealthReportUpdateWithWhereUniqueWithoutLocationInput | HealthReportUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: HealthReportUpdateManyWithWhereWithoutLocationInput | HealthReportUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: HealthReportScalarWhereInput | HealthReportScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: XOR<UserCreateWithoutLocationInput, UserUncheckedCreateWithoutLocationInput> | UserCreateWithoutLocationInput[] | UserUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: UserCreateOrConnectWithoutLocationInput | UserCreateOrConnectWithoutLocationInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutLocationInput | UserUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: UserCreateManyLocationInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutLocationInput | UserUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: UserUpdateManyWithWhereWithoutLocationInput | UserUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type WaterQualityReportUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: XOR<WaterQualityReportCreateWithoutLocationInput, WaterQualityReportUncheckedCreateWithoutLocationInput> | WaterQualityReportCreateWithoutLocationInput[] | WaterQualityReportUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutLocationInput | WaterQualityReportCreateOrConnectWithoutLocationInput[]
    upsert?: WaterQualityReportUpsertWithWhereUniqueWithoutLocationInput | WaterQualityReportUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: WaterQualityReportCreateManyLocationInputEnvelope
    set?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    disconnect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    delete?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    update?: WaterQualityReportUpdateWithWhereUniqueWithoutLocationInput | WaterQualityReportUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: WaterQualityReportUpdateManyWithWhereWithoutLocationInput | WaterQualityReportUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: WaterQualityReportScalarWhereInput | WaterQualityReportScalarWhereInput[]
  }

  export type HealthReportCreatesymptomsInput = {
    set: string[]
  }

  export type UserCreateNestedOneWithoutReportsInput = {
    create?: XOR<UserCreateWithoutReportsInput, UserUncheckedCreateWithoutReportsInput>
    connectOrCreate?: UserCreateOrConnectWithoutReportsInput
    connect?: UserWhereUniqueInput
  }

  export type LocationCreateNestedOneWithoutHealthReportInput = {
    connect?: LocationWhereUniqueInput
  }

  export type HealthReportUpdatesymptomsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumDiseaseFieldUpdateOperationsInput = {
    set?: $Enums.Disease
  }

  export type UserUpdateOneRequiredWithoutReportsNestedInput = {
    create?: XOR<UserCreateWithoutReportsInput, UserUncheckedCreateWithoutReportsInput>
    connectOrCreate?: UserCreateOrConnectWithoutReportsInput
    upsert?: UserUpsertWithoutReportsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutReportsInput, UserUpdateWithoutReportsInput>, UserUncheckedUpdateWithoutReportsInput>
  }

  export type LocationUpdateOneRequiredWithoutHealthReportNestedInput = {
    connect?: LocationWhereUniqueInput
    update?: XOR<XOR<LocationUpdateToOneWithWhereWithoutHealthReportInput, LocationUpdateWithoutHealthReportInput>, LocationUncheckedUpdateWithoutHealthReportInput>
  }

  export type UserCreateNestedOneWithoutWaterReportsInput = {
    create?: XOR<UserCreateWithoutWaterReportsInput, UserUncheckedCreateWithoutWaterReportsInput>
    connectOrCreate?: UserCreateOrConnectWithoutWaterReportsInput
    connect?: UserWhereUniqueInput
  }

  export type LocationCreateNestedOneWithoutWaterQualityReportInput = {
    connect?: LocationWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutWaterReportsNestedInput = {
    create?: XOR<UserCreateWithoutWaterReportsInput, UserUncheckedCreateWithoutWaterReportsInput>
    connectOrCreate?: UserCreateOrConnectWithoutWaterReportsInput
    upsert?: UserUpsertWithoutWaterReportsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutWaterReportsInput, UserUpdateWithoutWaterReportsInput>, UserUncheckedUpdateWithoutWaterReportsInput>
  }

  export type LocationUpdateOneRequiredWithoutWaterQualityReportNestedInput = {
    connect?: LocationWhereUniqueInput
    update?: XOR<XOR<LocationUpdateToOneWithWhereWithoutWaterQualityReportInput, LocationUpdateWithoutWaterQualityReportInput>, LocationUncheckedUpdateWithoutWaterQualityReportInput>
  }

  export type LocationCreateNestedManyWithoutClusterInput = {
    connect?: LocationWhereUniqueInput | LocationWhereUniqueInput[]
  }

  export type AlertCreateNestedManyWithoutClusterInput = {
    create?: XOR<AlertCreateWithoutClusterInput, AlertUncheckedCreateWithoutClusterInput> | AlertCreateWithoutClusterInput[] | AlertUncheckedCreateWithoutClusterInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutClusterInput | AlertCreateOrConnectWithoutClusterInput[]
    createMany?: AlertCreateManyClusterInputEnvelope
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
  }

  export type LocationUncheckedCreateNestedManyWithoutClusterInput = {
    connect?: LocationWhereUniqueInput | LocationWhereUniqueInput[]
  }

  export type AlertUncheckedCreateNestedManyWithoutClusterInput = {
    create?: XOR<AlertCreateWithoutClusterInput, AlertUncheckedCreateWithoutClusterInput> | AlertCreateWithoutClusterInput[] | AlertUncheckedCreateWithoutClusterInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutClusterInput | AlertCreateOrConnectWithoutClusterInput[]
    createMany?: AlertCreateManyClusterInputEnvelope
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
  }

  export type LocationUpdateManyWithoutClusterNestedInput = {
    set?: LocationWhereUniqueInput | LocationWhereUniqueInput[]
    disconnect?: LocationWhereUniqueInput | LocationWhereUniqueInput[]
    delete?: LocationWhereUniqueInput | LocationWhereUniqueInput[]
    connect?: LocationWhereUniqueInput | LocationWhereUniqueInput[]
    update?: LocationUpdateWithWhereUniqueWithoutClusterInput | LocationUpdateWithWhereUniqueWithoutClusterInput[]
    updateMany?: LocationUpdateManyWithWhereWithoutClusterInput | LocationUpdateManyWithWhereWithoutClusterInput[]
    deleteMany?: LocationScalarWhereInput | LocationScalarWhereInput[]
  }

  export type AlertUpdateManyWithoutClusterNestedInput = {
    create?: XOR<AlertCreateWithoutClusterInput, AlertUncheckedCreateWithoutClusterInput> | AlertCreateWithoutClusterInput[] | AlertUncheckedCreateWithoutClusterInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutClusterInput | AlertCreateOrConnectWithoutClusterInput[]
    upsert?: AlertUpsertWithWhereUniqueWithoutClusterInput | AlertUpsertWithWhereUniqueWithoutClusterInput[]
    createMany?: AlertCreateManyClusterInputEnvelope
    set?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    disconnect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    delete?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    update?: AlertUpdateWithWhereUniqueWithoutClusterInput | AlertUpdateWithWhereUniqueWithoutClusterInput[]
    updateMany?: AlertUpdateManyWithWhereWithoutClusterInput | AlertUpdateManyWithWhereWithoutClusterInput[]
    deleteMany?: AlertScalarWhereInput | AlertScalarWhereInput[]
  }

  export type LocationUncheckedUpdateManyWithoutClusterNestedInput = {
    set?: LocationWhereUniqueInput | LocationWhereUniqueInput[]
    disconnect?: LocationWhereUniqueInput | LocationWhereUniqueInput[]
    delete?: LocationWhereUniqueInput | LocationWhereUniqueInput[]
    connect?: LocationWhereUniqueInput | LocationWhereUniqueInput[]
    update?: LocationUpdateWithWhereUniqueWithoutClusterInput | LocationUpdateWithWhereUniqueWithoutClusterInput[]
    updateMany?: LocationUpdateManyWithWhereWithoutClusterInput | LocationUpdateManyWithWhereWithoutClusterInput[]
    deleteMany?: LocationScalarWhereInput | LocationScalarWhereInput[]
  }

  export type AlertUncheckedUpdateManyWithoutClusterNestedInput = {
    create?: XOR<AlertCreateWithoutClusterInput, AlertUncheckedCreateWithoutClusterInput> | AlertCreateWithoutClusterInput[] | AlertUncheckedCreateWithoutClusterInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutClusterInput | AlertCreateOrConnectWithoutClusterInput[]
    upsert?: AlertUpsertWithWhereUniqueWithoutClusterInput | AlertUpsertWithWhereUniqueWithoutClusterInput[]
    createMany?: AlertCreateManyClusterInputEnvelope
    set?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    disconnect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    delete?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    update?: AlertUpdateWithWhereUniqueWithoutClusterInput | AlertUpdateWithWhereUniqueWithoutClusterInput[]
    updateMany?: AlertUpdateManyWithWhereWithoutClusterInput | AlertUpdateManyWithWhereWithoutClusterInput[]
    deleteMany?: AlertScalarWhereInput | AlertScalarWhereInput[]
  }

  export type LocationClusterCreateNestedOneWithoutAlertsInput = {
    create?: XOR<LocationClusterCreateWithoutAlertsInput, LocationClusterUncheckedCreateWithoutAlertsInput>
    connectOrCreate?: LocationClusterCreateOrConnectWithoutAlertsInput
    connect?: LocationClusterWhereUniqueInput
  }

  export type UserCreateNestedManyWithoutAlertsInput = {
    create?: XOR<UserCreateWithoutAlertsInput, UserUncheckedCreateWithoutAlertsInput> | UserCreateWithoutAlertsInput[] | UserUncheckedCreateWithoutAlertsInput[]
    connectOrCreate?: UserCreateOrConnectWithoutAlertsInput | UserCreateOrConnectWithoutAlertsInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutAlertsInput = {
    create?: XOR<UserCreateWithoutAlertsInput, UserUncheckedCreateWithoutAlertsInput> | UserCreateWithoutAlertsInput[] | UserUncheckedCreateWithoutAlertsInput[]
    connectOrCreate?: UserCreateOrConnectWithoutAlertsInput | UserCreateOrConnectWithoutAlertsInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type EnumSeverityFieldUpdateOperationsInput = {
    set?: $Enums.Severity
  }

  export type LocationClusterUpdateOneRequiredWithoutAlertsNestedInput = {
    create?: XOR<LocationClusterCreateWithoutAlertsInput, LocationClusterUncheckedCreateWithoutAlertsInput>
    connectOrCreate?: LocationClusterCreateOrConnectWithoutAlertsInput
    upsert?: LocationClusterUpsertWithoutAlertsInput
    connect?: LocationClusterWhereUniqueInput
    update?: XOR<XOR<LocationClusterUpdateToOneWithWhereWithoutAlertsInput, LocationClusterUpdateWithoutAlertsInput>, LocationClusterUncheckedUpdateWithoutAlertsInput>
  }

  export type UserUpdateManyWithoutAlertsNestedInput = {
    create?: XOR<UserCreateWithoutAlertsInput, UserUncheckedCreateWithoutAlertsInput> | UserCreateWithoutAlertsInput[] | UserUncheckedCreateWithoutAlertsInput[]
    connectOrCreate?: UserCreateOrConnectWithoutAlertsInput | UserCreateOrConnectWithoutAlertsInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutAlertsInput | UserUpsertWithWhereUniqueWithoutAlertsInput[]
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutAlertsInput | UserUpdateWithWhereUniqueWithoutAlertsInput[]
    updateMany?: UserUpdateManyWithWhereWithoutAlertsInput | UserUpdateManyWithWhereWithoutAlertsInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutAlertsNestedInput = {
    create?: XOR<UserCreateWithoutAlertsInput, UserUncheckedCreateWithoutAlertsInput> | UserCreateWithoutAlertsInput[] | UserUncheckedCreateWithoutAlertsInput[]
    connectOrCreate?: UserCreateOrConnectWithoutAlertsInput | UserCreateOrConnectWithoutAlertsInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutAlertsInput | UserUpsertWithWhereUniqueWithoutAlertsInput[]
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutAlertsInput | UserUpdateWithWhereUniqueWithoutAlertsInput[]
    updateMany?: UserUpdateManyWithWhereWithoutAlertsInput | UserUpdateManyWithWhereWithoutAlertsInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedEnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedEnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumDiseaseFilter<$PrismaModel = never> = {
    equals?: $Enums.Disease | EnumDiseaseFieldRefInput<$PrismaModel>
    in?: $Enums.Disease[] | ListEnumDiseaseFieldRefInput<$PrismaModel>
    notIn?: $Enums.Disease[] | ListEnumDiseaseFieldRefInput<$PrismaModel>
    not?: NestedEnumDiseaseFilter<$PrismaModel> | $Enums.Disease
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedEnumDiseaseWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Disease | EnumDiseaseFieldRefInput<$PrismaModel>
    in?: $Enums.Disease[] | ListEnumDiseaseFieldRefInput<$PrismaModel>
    notIn?: $Enums.Disease[] | ListEnumDiseaseFieldRefInput<$PrismaModel>
    not?: NestedEnumDiseaseWithAggregatesFilter<$PrismaModel> | $Enums.Disease
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDiseaseFilter<$PrismaModel>
    _max?: NestedEnumDiseaseFilter<$PrismaModel>
  }

  export type NestedEnumSeverityFilter<$PrismaModel = never> = {
    equals?: $Enums.Severity | EnumSeverityFieldRefInput<$PrismaModel>
    in?: $Enums.Severity[] | ListEnumSeverityFieldRefInput<$PrismaModel>
    notIn?: $Enums.Severity[] | ListEnumSeverityFieldRefInput<$PrismaModel>
    not?: NestedEnumSeverityFilter<$PrismaModel> | $Enums.Severity
  }

  export type NestedEnumSeverityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Severity | EnumSeverityFieldRefInput<$PrismaModel>
    in?: $Enums.Severity[] | ListEnumSeverityFieldRefInput<$PrismaModel>
    notIn?: $Enums.Severity[] | ListEnumSeverityFieldRefInput<$PrismaModel>
    not?: NestedEnumSeverityWithAggregatesFilter<$PrismaModel> | $Enums.Severity
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSeverityFilter<$PrismaModel>
    _max?: NestedEnumSeverityFilter<$PrismaModel>
  }

  export type HealthReportCreateWithoutUserInput = {
    symptoms?: HealthReportCreatesymptomsInput | string[]
    severity: number
    diseasePred: $Enums.Disease
    taste: string
    looks: string
    source: string
    createdAt?: Date | string
    location: LocationCreateNestedOneWithoutHealthReportInput
  }

  export type HealthReportUncheckedCreateWithoutUserInput = {
    id?: number
    symptoms?: HealthReportCreatesymptomsInput | string[]
    severity: number
    diseasePred: $Enums.Disease
    taste: string
    looks: string
    source: string
    locationId: number
    createdAt?: Date | string
  }

  export type HealthReportCreateOrConnectWithoutUserInput = {
    where: HealthReportWhereUniqueInput
    create: XOR<HealthReportCreateWithoutUserInput, HealthReportUncheckedCreateWithoutUserInput>
  }

  export type HealthReportCreateManyUserInputEnvelope = {
    data: HealthReportCreateManyUserInput | HealthReportCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type WaterQualityReportCreateWithoutUserInput = {
    turbidity: number
    pHlevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    qualityPred: number
    deviceId: number
    createdAt?: Date | string
    location: LocationCreateNestedOneWithoutWaterQualityReportInput
  }

  export type WaterQualityReportUncheckedCreateWithoutUserInput = {
    id?: number
    turbidity: number
    pHlevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    qualityPred: number
    deviceId: number
    locationId: number
    createdAt?: Date | string
  }

  export type WaterQualityReportCreateOrConnectWithoutUserInput = {
    where: WaterQualityReportWhereUniqueInput
    create: XOR<WaterQualityReportCreateWithoutUserInput, WaterQualityReportUncheckedCreateWithoutUserInput>
  }

  export type WaterQualityReportCreateManyUserInputEnvelope = {
    data: WaterQualityReportCreateManyUserInput | WaterQualityReportCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type AlertCreateWithoutNotifiedUsersInput = {
    message: string
    severity: $Enums.Severity
    createdAt?: Date | string
    cluster: LocationClusterCreateNestedOneWithoutAlertsInput
  }

  export type AlertUncheckedCreateWithoutNotifiedUsersInput = {
    id?: number
    message: string
    severity: $Enums.Severity
    clusterId: number
    createdAt?: Date | string
  }

  export type AlertCreateOrConnectWithoutNotifiedUsersInput = {
    where: AlertWhereUniqueInput
    create: XOR<AlertCreateWithoutNotifiedUsersInput, AlertUncheckedCreateWithoutNotifiedUsersInput>
  }

  export type HealthReportUpsertWithWhereUniqueWithoutUserInput = {
    where: HealthReportWhereUniqueInput
    update: XOR<HealthReportUpdateWithoutUserInput, HealthReportUncheckedUpdateWithoutUserInput>
    create: XOR<HealthReportCreateWithoutUserInput, HealthReportUncheckedCreateWithoutUserInput>
  }

  export type HealthReportUpdateWithWhereUniqueWithoutUserInput = {
    where: HealthReportWhereUniqueInput
    data: XOR<HealthReportUpdateWithoutUserInput, HealthReportUncheckedUpdateWithoutUserInput>
  }

  export type HealthReportUpdateManyWithWhereWithoutUserInput = {
    where: HealthReportScalarWhereInput
    data: XOR<HealthReportUpdateManyMutationInput, HealthReportUncheckedUpdateManyWithoutUserInput>
  }

  export type HealthReportScalarWhereInput = {
    AND?: HealthReportScalarWhereInput | HealthReportScalarWhereInput[]
    OR?: HealthReportScalarWhereInput[]
    NOT?: HealthReportScalarWhereInput | HealthReportScalarWhereInput[]
    id?: IntFilter<"HealthReport"> | number
    userCognitoId?: StringFilter<"HealthReport"> | string
    symptoms?: StringNullableListFilter<"HealthReport">
    severity?: FloatFilter<"HealthReport"> | number
    diseasePred?: EnumDiseaseFilter<"HealthReport"> | $Enums.Disease
    taste?: StringFilter<"HealthReport"> | string
    looks?: StringFilter<"HealthReport"> | string
    source?: StringFilter<"HealthReport"> | string
    locationId?: IntFilter<"HealthReport"> | number
    createdAt?: DateTimeFilter<"HealthReport"> | Date | string
  }

  export type WaterQualityReportUpsertWithWhereUniqueWithoutUserInput = {
    where: WaterQualityReportWhereUniqueInput
    update: XOR<WaterQualityReportUpdateWithoutUserInput, WaterQualityReportUncheckedUpdateWithoutUserInput>
    create: XOR<WaterQualityReportCreateWithoutUserInput, WaterQualityReportUncheckedCreateWithoutUserInput>
  }

  export type WaterQualityReportUpdateWithWhereUniqueWithoutUserInput = {
    where: WaterQualityReportWhereUniqueInput
    data: XOR<WaterQualityReportUpdateWithoutUserInput, WaterQualityReportUncheckedUpdateWithoutUserInput>
  }

  export type WaterQualityReportUpdateManyWithWhereWithoutUserInput = {
    where: WaterQualityReportScalarWhereInput
    data: XOR<WaterQualityReportUpdateManyMutationInput, WaterQualityReportUncheckedUpdateManyWithoutUserInput>
  }

  export type WaterQualityReportScalarWhereInput = {
    AND?: WaterQualityReportScalarWhereInput | WaterQualityReportScalarWhereInput[]
    OR?: WaterQualityReportScalarWhereInput[]
    NOT?: WaterQualityReportScalarWhereInput | WaterQualityReportScalarWhereInput[]
    id?: IntFilter<"WaterQualityReport"> | number
    userId?: IntFilter<"WaterQualityReport"> | number
    turbidity?: FloatFilter<"WaterQualityReport"> | number
    pHlevel?: FloatFilter<"WaterQualityReport"> | number
    hardness?: FloatFilter<"WaterQualityReport"> | number
    tds?: FloatFilter<"WaterQualityReport"> | number
    chloramines?: FloatFilter<"WaterQualityReport"> | number
    suflates?: FloatFilter<"WaterQualityReport"> | number
    conductivity?: FloatFilter<"WaterQualityReport"> | number
    organicCarbon?: FloatFilter<"WaterQualityReport"> | number
    trihalomethanes?: FloatFilter<"WaterQualityReport"> | number
    qualityPred?: FloatFilter<"WaterQualityReport"> | number
    deviceId?: IntFilter<"WaterQualityReport"> | number
    locationId?: IntFilter<"WaterQualityReport"> | number
    createdAt?: DateTimeFilter<"WaterQualityReport"> | Date | string
  }

  export type LocationUpdateToOneWithWhereWithoutUserInput = {
    where?: LocationWhereInput
    data: XOR<LocationUpdateWithoutUserInput, LocationUncheckedUpdateWithoutUserInput>
  }

  export type LocationUpdateWithoutUserInput = {
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    HealthReport?: HealthReportUpdateManyWithoutLocationNestedInput
    WaterQualityReport?: WaterQualityReportUpdateManyWithoutLocationNestedInput
    cluster?: LocationClusterUpdateOneWithoutLocationsNestedInput
  }

  export type LocationUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    clusterId?: NullableIntFieldUpdateOperationsInput | number | null
    HealthReport?: HealthReportUncheckedUpdateManyWithoutLocationNestedInput
    WaterQualityReport?: WaterQualityReportUncheckedUpdateManyWithoutLocationNestedInput
  }

  export type AlertUpsertWithWhereUniqueWithoutNotifiedUsersInput = {
    where: AlertWhereUniqueInput
    update: XOR<AlertUpdateWithoutNotifiedUsersInput, AlertUncheckedUpdateWithoutNotifiedUsersInput>
    create: XOR<AlertCreateWithoutNotifiedUsersInput, AlertUncheckedCreateWithoutNotifiedUsersInput>
  }

  export type AlertUpdateWithWhereUniqueWithoutNotifiedUsersInput = {
    where: AlertWhereUniqueInput
    data: XOR<AlertUpdateWithoutNotifiedUsersInput, AlertUncheckedUpdateWithoutNotifiedUsersInput>
  }

  export type AlertUpdateManyWithWhereWithoutNotifiedUsersInput = {
    where: AlertScalarWhereInput
    data: XOR<AlertUpdateManyMutationInput, AlertUncheckedUpdateManyWithoutNotifiedUsersInput>
  }

  export type AlertScalarWhereInput = {
    AND?: AlertScalarWhereInput | AlertScalarWhereInput[]
    OR?: AlertScalarWhereInput[]
    NOT?: AlertScalarWhereInput | AlertScalarWhereInput[]
    id?: IntFilter<"Alert"> | number
    message?: StringFilter<"Alert"> | string
    severity?: EnumSeverityFilter<"Alert"> | $Enums.Severity
    clusterId?: IntFilter<"Alert"> | number
    createdAt?: DateTimeFilter<"Alert"> | Date | string
  }

  export type HealthReportCreateWithoutLocationInput = {
    symptoms?: HealthReportCreatesymptomsInput | string[]
    severity: number
    diseasePred: $Enums.Disease
    taste: string
    looks: string
    source: string
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutReportsInput
  }

  export type HealthReportUncheckedCreateWithoutLocationInput = {
    id?: number
    userCognitoId: string
    symptoms?: HealthReportCreatesymptomsInput | string[]
    severity: number
    diseasePred: $Enums.Disease
    taste: string
    looks: string
    source: string
    createdAt?: Date | string
  }

  export type HealthReportCreateOrConnectWithoutLocationInput = {
    where: HealthReportWhereUniqueInput
    create: XOR<HealthReportCreateWithoutLocationInput, HealthReportUncheckedCreateWithoutLocationInput>
  }

  export type HealthReportUpsertWithWhereUniqueWithoutLocationInput = {
    where: HealthReportWhereUniqueInput
    update: XOR<HealthReportUpdateWithoutLocationInput, HealthReportUncheckedUpdateWithoutLocationInput>
    create: XOR<HealthReportCreateWithoutLocationInput, HealthReportUncheckedCreateWithoutLocationInput>
  }

  export type HealthReportCreateManyLocationInputEnvelope = {
    data: HealthReportCreateManyLocationInput | HealthReportCreateManyLocationInput[]
    skipDuplicates?: boolean
  }

  export type HealthReportUpdateWithWhereUniqueWithoutLocationInput = {
    where: HealthReportWhereUniqueInput
    data: XOR<HealthReportUpdateWithoutLocationInput, HealthReportUncheckedUpdateWithoutLocationInput>
  }

  export type HealthReportUpdateManyWithWhereWithoutLocationInput = {
    where: HealthReportScalarWhereInput
    data: XOR<HealthReportUpdateManyMutationInput, HealthReportUncheckedUpdateManyWithoutLocationInput>
  }

  export type UserCreateWithoutLocationInput = {
    userCognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    abhaId?: string | null
    age: number
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportCreateNestedManyWithoutUserInput
    waterReports?: WaterQualityReportCreateNestedManyWithoutUserInput
    alerts?: AlertCreateNestedManyWithoutNotifiedUsersInput
  }

  export type UserUncheckedCreateWithoutLocationInput = {
    id?: number
    userCognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    abhaId?: string | null
    age: number
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportUncheckedCreateNestedManyWithoutUserInput
    waterReports?: WaterQualityReportUncheckedCreateNestedManyWithoutUserInput
    alerts?: AlertUncheckedCreateNestedManyWithoutNotifiedUsersInput
  }

  export type UserCreateOrConnectWithoutLocationInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutLocationInput, UserUncheckedCreateWithoutLocationInput>
  }

  export type UserUpsertWithWhereUniqueWithoutLocationInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutLocationInput, UserUncheckedUpdateWithoutLocationInput>
    create: XOR<UserCreateWithoutLocationInput, UserUncheckedCreateWithoutLocationInput>
  }

  export type UserCreateManyLocationInputEnvelope = {
    data: UserCreateManyLocationInput | UserCreateManyLocationInput[]
    skipDuplicates?: boolean
  }

  export type UserUpdateWithWhereUniqueWithoutLocationInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutLocationInput, UserUncheckedUpdateWithoutLocationInput>
  }

  export type UserUpdateManyWithWhereWithoutLocationInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutLocationInput>
  }

  export type UserScalarWhereInput = {
    AND?: UserScalarWhereInput | UserScalarWhereInput[]
    OR?: UserScalarWhereInput[]
    NOT?: UserScalarWhereInput | UserScalarWhereInput[]
    id?: IntFilter<"User"> | number
    userCognitoId?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    role?: EnumRoleFilter<"User"> | $Enums.Role
    phone?: StringFilter<"User"> | string
    abhaId?: StringNullableFilter<"User"> | string | null
    age?: IntFilter<"User"> | number
    locationId?: IntFilter<"User"> | number
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
  }

  export type WaterQualityReportCreateWithoutLocationInput = {
    turbidity: number
    pHlevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    qualityPred: number
    deviceId: number
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutWaterReportsInput
  }

  export type WaterQualityReportUncheckedCreateWithoutLocationInput = {
    id?: number
    userId: number
    turbidity: number
    pHlevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    qualityPred: number
    deviceId: number
    createdAt?: Date | string
  }

  export type WaterQualityReportCreateOrConnectWithoutLocationInput = {
    where: WaterQualityReportWhereUniqueInput
    create: XOR<WaterQualityReportCreateWithoutLocationInput, WaterQualityReportUncheckedCreateWithoutLocationInput>
  }

  export type WaterQualityReportUpsertWithWhereUniqueWithoutLocationInput = {
    where: WaterQualityReportWhereUniqueInput
    update: XOR<WaterQualityReportUpdateWithoutLocationInput, WaterQualityReportUncheckedUpdateWithoutLocationInput>
    create: XOR<WaterQualityReportCreateWithoutLocationInput, WaterQualityReportUncheckedCreateWithoutLocationInput>
  }

  export type WaterQualityReportCreateManyLocationInputEnvelope = {
    data: WaterQualityReportCreateManyLocationInput | WaterQualityReportCreateManyLocationInput[]
    skipDuplicates?: boolean
  }

  export type WaterQualityReportUpdateWithWhereUniqueWithoutLocationInput = {
    where: WaterQualityReportWhereUniqueInput
    data: XOR<WaterQualityReportUpdateWithoutLocationInput, WaterQualityReportUncheckedUpdateWithoutLocationInput>
  }

  export type WaterQualityReportUpdateManyWithWhereWithoutLocationInput = {
    where: WaterQualityReportScalarWhereInput
    data: XOR<WaterQualityReportUpdateManyMutationInput, WaterQualityReportUncheckedUpdateManyWithoutLocationInput>
  }

  export type LocationClusterCreateWithoutLocationsInput = {
    name: string
    description: string
    createdAt?: Date | string
    alerts?: AlertCreateNestedManyWithoutClusterInput
  }

  export type LocationClusterUncheckedCreateWithoutLocationsInput = {
    id?: number
    name: string
    description: string
    createdAt?: Date | string
    alerts?: AlertUncheckedCreateNestedManyWithoutClusterInput
  }

  export type LocationClusterCreateOrConnectWithoutLocationsInput = {
    where: LocationClusterWhereUniqueInput
    create: XOR<LocationClusterCreateWithoutLocationsInput, LocationClusterUncheckedCreateWithoutLocationsInput>
  }

  export type LocationClusterUpsertWithoutLocationsInput = {
    update: XOR<LocationClusterUpdateWithoutLocationsInput, LocationClusterUncheckedUpdateWithoutLocationsInput>
    create: XOR<LocationClusterCreateWithoutLocationsInput, LocationClusterUncheckedCreateWithoutLocationsInput>
    where?: LocationClusterWhereInput
  }

  export type LocationClusterUpdateToOneWithWhereWithoutLocationsInput = {
    where?: LocationClusterWhereInput
    data: XOR<LocationClusterUpdateWithoutLocationsInput, LocationClusterUncheckedUpdateWithoutLocationsInput>
  }

  export type LocationClusterUpdateWithoutLocationsInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    alerts?: AlertUpdateManyWithoutClusterNestedInput
  }

  export type LocationClusterUncheckedUpdateWithoutLocationsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    alerts?: AlertUncheckedUpdateManyWithoutClusterNestedInput
  }

  export type UserCreateWithoutReportsInput = {
    userCognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    abhaId?: string | null
    age: number
    createdAt?: Date | string
    updatedAt?: Date | string
    waterReports?: WaterQualityReportCreateNestedManyWithoutUserInput
    location?: LocationCreateNestedOneWithoutUserInput
    alerts?: AlertCreateNestedManyWithoutNotifiedUsersInput
  }

  export type UserUncheckedCreateWithoutReportsInput = {
    id?: number
    userCognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    abhaId?: string | null
    age: number
    locationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    waterReports?: WaterQualityReportUncheckedCreateNestedManyWithoutUserInput
    alerts?: AlertUncheckedCreateNestedManyWithoutNotifiedUsersInput
  }

  export type UserCreateOrConnectWithoutReportsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutReportsInput, UserUncheckedCreateWithoutReportsInput>
  }

  export type UserUpsertWithoutReportsInput = {
    update: XOR<UserUpdateWithoutReportsInput, UserUncheckedUpdateWithoutReportsInput>
    create: XOR<UserCreateWithoutReportsInput, UserUncheckedCreateWithoutReportsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutReportsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutReportsInput, UserUncheckedUpdateWithoutReportsInput>
  }

  export type UserUpdateWithoutReportsInput = {
    userCognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    waterReports?: WaterQualityReportUpdateManyWithoutUserNestedInput
    location?: LocationUpdateOneWithoutUserNestedInput
    alerts?: AlertUpdateManyWithoutNotifiedUsersNestedInput
  }

  export type UserUncheckedUpdateWithoutReportsInput = {
    id?: IntFieldUpdateOperationsInput | number
    userCognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    waterReports?: WaterQualityReportUncheckedUpdateManyWithoutUserNestedInput
    alerts?: AlertUncheckedUpdateManyWithoutNotifiedUsersNestedInput
  }

  export type LocationUpdateToOneWithWhereWithoutHealthReportInput = {
    where?: LocationWhereInput
    data: XOR<LocationUpdateWithoutHealthReportInput, LocationUncheckedUpdateWithoutHealthReportInput>
  }

  export type LocationUpdateWithoutHealthReportInput = {
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    User?: UserUpdateManyWithoutLocationNestedInput
    WaterQualityReport?: WaterQualityReportUpdateManyWithoutLocationNestedInput
    cluster?: LocationClusterUpdateOneWithoutLocationsNestedInput
  }

  export type LocationUncheckedUpdateWithoutHealthReportInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    clusterId?: NullableIntFieldUpdateOperationsInput | number | null
    User?: UserUncheckedUpdateManyWithoutLocationNestedInput
    WaterQualityReport?: WaterQualityReportUncheckedUpdateManyWithoutLocationNestedInput
  }

  export type UserCreateWithoutWaterReportsInput = {
    userCognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    abhaId?: string | null
    age: number
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportCreateNestedManyWithoutUserInput
    location?: LocationCreateNestedOneWithoutUserInput
    alerts?: AlertCreateNestedManyWithoutNotifiedUsersInput
  }

  export type UserUncheckedCreateWithoutWaterReportsInput = {
    id?: number
    userCognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    abhaId?: string | null
    age: number
    locationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportUncheckedCreateNestedManyWithoutUserInput
    alerts?: AlertUncheckedCreateNestedManyWithoutNotifiedUsersInput
  }

  export type UserCreateOrConnectWithoutWaterReportsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutWaterReportsInput, UserUncheckedCreateWithoutWaterReportsInput>
  }

  export type UserUpsertWithoutWaterReportsInput = {
    update: XOR<UserUpdateWithoutWaterReportsInput, UserUncheckedUpdateWithoutWaterReportsInput>
    create: XOR<UserCreateWithoutWaterReportsInput, UserUncheckedCreateWithoutWaterReportsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutWaterReportsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutWaterReportsInput, UserUncheckedUpdateWithoutWaterReportsInput>
  }

  export type UserUpdateWithoutWaterReportsInput = {
    userCognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportUpdateManyWithoutUserNestedInput
    location?: LocationUpdateOneWithoutUserNestedInput
    alerts?: AlertUpdateManyWithoutNotifiedUsersNestedInput
  }

  export type UserUncheckedUpdateWithoutWaterReportsInput = {
    id?: IntFieldUpdateOperationsInput | number
    userCognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportUncheckedUpdateManyWithoutUserNestedInput
    alerts?: AlertUncheckedUpdateManyWithoutNotifiedUsersNestedInput
  }

  export type LocationUpdateToOneWithWhereWithoutWaterQualityReportInput = {
    where?: LocationWhereInput
    data: XOR<LocationUpdateWithoutWaterQualityReportInput, LocationUncheckedUpdateWithoutWaterQualityReportInput>
  }

  export type LocationUpdateWithoutWaterQualityReportInput = {
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    HealthReport?: HealthReportUpdateManyWithoutLocationNestedInput
    User?: UserUpdateManyWithoutLocationNestedInput
    cluster?: LocationClusterUpdateOneWithoutLocationsNestedInput
  }

  export type LocationUncheckedUpdateWithoutWaterQualityReportInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    clusterId?: NullableIntFieldUpdateOperationsInput | number | null
    HealthReport?: HealthReportUncheckedUpdateManyWithoutLocationNestedInput
    User?: UserUncheckedUpdateManyWithoutLocationNestedInput
  }

  export type AlertCreateWithoutClusterInput = {
    message: string
    severity: $Enums.Severity
    createdAt?: Date | string
    notifiedUsers?: UserCreateNestedManyWithoutAlertsInput
  }

  export type AlertUncheckedCreateWithoutClusterInput = {
    id?: number
    message: string
    severity: $Enums.Severity
    createdAt?: Date | string
    notifiedUsers?: UserUncheckedCreateNestedManyWithoutAlertsInput
  }

  export type AlertCreateOrConnectWithoutClusterInput = {
    where: AlertWhereUniqueInput
    create: XOR<AlertCreateWithoutClusterInput, AlertUncheckedCreateWithoutClusterInput>
  }

  export type AlertCreateManyClusterInputEnvelope = {
    data: AlertCreateManyClusterInput | AlertCreateManyClusterInput[]
    skipDuplicates?: boolean
  }

  export type LocationUpdateWithWhereUniqueWithoutClusterInput = {
    where: LocationWhereUniqueInput
    data: XOR<LocationUpdateWithoutClusterInput, LocationUncheckedUpdateWithoutClusterInput>
  }

  export type LocationUpdateManyWithWhereWithoutClusterInput = {
    where: LocationScalarWhereInput
    data: XOR<LocationUpdateManyMutationInput, LocationUncheckedUpdateManyWithoutClusterInput>
  }

  export type LocationScalarWhereInput = {
    AND?: LocationScalarWhereInput | LocationScalarWhereInput[]
    OR?: LocationScalarWhereInput[]
    NOT?: LocationScalarWhereInput | LocationScalarWhereInput[]
    id?: IntFilter<"Location"> | number
    address?: StringFilter<"Location"> | string
    city?: StringFilter<"Location"> | string
    state?: StringFilter<"Location"> | string
    country?: StringFilter<"Location"> | string
    clusterId?: IntNullableFilter<"Location"> | number | null
  }

  export type AlertUpsertWithWhereUniqueWithoutClusterInput = {
    where: AlertWhereUniqueInput
    update: XOR<AlertUpdateWithoutClusterInput, AlertUncheckedUpdateWithoutClusterInput>
    create: XOR<AlertCreateWithoutClusterInput, AlertUncheckedCreateWithoutClusterInput>
  }

  export type AlertUpdateWithWhereUniqueWithoutClusterInput = {
    where: AlertWhereUniqueInput
    data: XOR<AlertUpdateWithoutClusterInput, AlertUncheckedUpdateWithoutClusterInput>
  }

  export type AlertUpdateManyWithWhereWithoutClusterInput = {
    where: AlertScalarWhereInput
    data: XOR<AlertUpdateManyMutationInput, AlertUncheckedUpdateManyWithoutClusterInput>
  }

  export type LocationClusterCreateWithoutAlertsInput = {
    name: string
    description: string
    createdAt?: Date | string
    locations?: LocationCreateNestedManyWithoutClusterInput
  }

  export type LocationClusterUncheckedCreateWithoutAlertsInput = {
    id?: number
    name: string
    description: string
    createdAt?: Date | string
    locations?: LocationUncheckedCreateNestedManyWithoutClusterInput
  }

  export type LocationClusterCreateOrConnectWithoutAlertsInput = {
    where: LocationClusterWhereUniqueInput
    create: XOR<LocationClusterCreateWithoutAlertsInput, LocationClusterUncheckedCreateWithoutAlertsInput>
  }

  export type UserCreateWithoutAlertsInput = {
    userCognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    abhaId?: string | null
    age: number
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportCreateNestedManyWithoutUserInput
    waterReports?: WaterQualityReportCreateNestedManyWithoutUserInput
    location?: LocationCreateNestedOneWithoutUserInput
  }

  export type UserUncheckedCreateWithoutAlertsInput = {
    id?: number
    userCognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    abhaId?: string | null
    age: number
    locationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportUncheckedCreateNestedManyWithoutUserInput
    waterReports?: WaterQualityReportUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutAlertsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAlertsInput, UserUncheckedCreateWithoutAlertsInput>
  }

  export type LocationClusterUpsertWithoutAlertsInput = {
    update: XOR<LocationClusterUpdateWithoutAlertsInput, LocationClusterUncheckedUpdateWithoutAlertsInput>
    create: XOR<LocationClusterCreateWithoutAlertsInput, LocationClusterUncheckedCreateWithoutAlertsInput>
    where?: LocationClusterWhereInput
  }

  export type LocationClusterUpdateToOneWithWhereWithoutAlertsInput = {
    where?: LocationClusterWhereInput
    data: XOR<LocationClusterUpdateWithoutAlertsInput, LocationClusterUncheckedUpdateWithoutAlertsInput>
  }

  export type LocationClusterUpdateWithoutAlertsInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    locations?: LocationUpdateManyWithoutClusterNestedInput
  }

  export type LocationClusterUncheckedUpdateWithoutAlertsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    locations?: LocationUncheckedUpdateManyWithoutClusterNestedInput
  }

  export type UserUpsertWithWhereUniqueWithoutAlertsInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutAlertsInput, UserUncheckedUpdateWithoutAlertsInput>
    create: XOR<UserCreateWithoutAlertsInput, UserUncheckedCreateWithoutAlertsInput>
  }

  export type UserUpdateWithWhereUniqueWithoutAlertsInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutAlertsInput, UserUncheckedUpdateWithoutAlertsInput>
  }

  export type UserUpdateManyWithWhereWithoutAlertsInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutAlertsInput>
  }

  export type HealthReportCreateManyUserInput = {
    id?: number
    symptoms?: HealthReportCreatesymptomsInput | string[]
    severity: number
    diseasePred: $Enums.Disease
    taste: string
    looks: string
    source: string
    locationId: number
    createdAt?: Date | string
  }

  export type WaterQualityReportCreateManyUserInput = {
    id?: number
    turbidity: number
    pHlevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    qualityPred: number
    deviceId: number
    locationId: number
    createdAt?: Date | string
  }

  export type HealthReportUpdateWithoutUserInput = {
    symptoms?: HealthReportUpdatesymptomsInput | string[]
    severity?: FloatFieldUpdateOperationsInput | number
    diseasePred?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    taste?: StringFieldUpdateOperationsInput | string
    looks?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutHealthReportNestedInput
  }

  export type HealthReportUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    symptoms?: HealthReportUpdatesymptomsInput | string[]
    severity?: FloatFieldUpdateOperationsInput | number
    diseasePred?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    taste?: StringFieldUpdateOperationsInput | string
    looks?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    symptoms?: HealthReportUpdatesymptomsInput | string[]
    severity?: FloatFieldUpdateOperationsInput | number
    diseasePred?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    taste?: StringFieldUpdateOperationsInput | string
    looks?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportUpdateWithoutUserInput = {
    turbidity?: FloatFieldUpdateOperationsInput | number
    pHlevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    qualityPred?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutWaterQualityReportNestedInput
  }

  export type WaterQualityReportUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    turbidity?: FloatFieldUpdateOperationsInput | number
    pHlevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    qualityPred?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    turbidity?: FloatFieldUpdateOperationsInput | number
    pHlevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    qualityPred?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertUpdateWithoutNotifiedUsersInput = {
    message?: StringFieldUpdateOperationsInput | string
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cluster?: LocationClusterUpdateOneRequiredWithoutAlertsNestedInput
  }

  export type AlertUncheckedUpdateWithoutNotifiedUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    message?: StringFieldUpdateOperationsInput | string
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
    clusterId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertUncheckedUpdateManyWithoutNotifiedUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    message?: StringFieldUpdateOperationsInput | string
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
    clusterId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportUpdateWithoutLocationInput = {
    symptoms?: HealthReportUpdatesymptomsInput | string[]
    severity?: FloatFieldUpdateOperationsInput | number
    diseasePred?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    taste?: StringFieldUpdateOperationsInput | string
    looks?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutReportsNestedInput
  }

  export type HealthReportUncheckedUpdateWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    userCognitoId?: StringFieldUpdateOperationsInput | string
    symptoms?: HealthReportUpdatesymptomsInput | string[]
    severity?: FloatFieldUpdateOperationsInput | number
    diseasePred?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    taste?: StringFieldUpdateOperationsInput | string
    looks?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportCreateManyLocationInput = {
    id?: number
    userCognitoId: string
    symptoms?: HealthReportCreatesymptomsInput | string[]
    severity: number
    diseasePred: $Enums.Disease
    taste: string
    looks: string
    source: string
    createdAt?: Date | string
  }

  export type HealthReportUncheckedUpdateManyWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    userCognitoId?: StringFieldUpdateOperationsInput | string
    symptoms?: HealthReportUpdatesymptomsInput | string[]
    severity?: FloatFieldUpdateOperationsInput | number
    diseasePred?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    taste?: StringFieldUpdateOperationsInput | string
    looks?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpdateWithoutLocationInput = {
    userCognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportUpdateManyWithoutUserNestedInput
    waterReports?: WaterQualityReportUpdateManyWithoutUserNestedInput
    alerts?: AlertUpdateManyWithoutNotifiedUsersNestedInput
  }

  export type UserUncheckedUpdateWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    userCognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportUncheckedUpdateManyWithoutUserNestedInput
    waterReports?: WaterQualityReportUncheckedUpdateManyWithoutUserNestedInput
    alerts?: AlertUncheckedUpdateManyWithoutNotifiedUsersNestedInput
  }

  export type UserCreateManyLocationInput = {
    id?: number
    userCognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    abhaId?: string | null
    age: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUncheckedUpdateManyWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    userCognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportUpdateWithoutLocationInput = {
    turbidity?: FloatFieldUpdateOperationsInput | number
    pHlevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    qualityPred?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutWaterReportsNestedInput
  }

  export type WaterQualityReportUncheckedUpdateWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    turbidity?: FloatFieldUpdateOperationsInput | number
    pHlevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    qualityPred?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportCreateManyLocationInput = {
    id?: number
    userId: number
    turbidity: number
    pHlevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    qualityPred: number
    deviceId: number
    createdAt?: Date | string
  }

  export type WaterQualityReportUncheckedUpdateManyWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    turbidity?: FloatFieldUpdateOperationsInput | number
    pHlevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    qualityPred?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertCreateManyClusterInput = {
    id?: number
    message: string
    severity: $Enums.Severity
    createdAt?: Date | string
  }

  export type LocationUpdateWithoutClusterInput = {
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    HealthReport?: HealthReportUpdateManyWithoutLocationNestedInput
    User?: UserUpdateManyWithoutLocationNestedInput
    WaterQualityReport?: WaterQualityReportUpdateManyWithoutLocationNestedInput
  }

  export type LocationUncheckedUpdateWithoutClusterInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    HealthReport?: HealthReportUncheckedUpdateManyWithoutLocationNestedInput
    User?: UserUncheckedUpdateManyWithoutLocationNestedInput
    WaterQualityReport?: WaterQualityReportUncheckedUpdateManyWithoutLocationNestedInput
  }

  export type LocationUncheckedUpdateManyWithoutClusterInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
  }

  export type AlertUpdateWithoutClusterInput = {
    message?: StringFieldUpdateOperationsInput | string
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notifiedUsers?: UserUpdateManyWithoutAlertsNestedInput
  }

  export type AlertUncheckedUpdateWithoutClusterInput = {
    id?: IntFieldUpdateOperationsInput | number
    message?: StringFieldUpdateOperationsInput | string
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notifiedUsers?: UserUncheckedUpdateManyWithoutAlertsNestedInput
  }

  export type AlertUncheckedUpdateManyWithoutClusterInput = {
    id?: IntFieldUpdateOperationsInput | number
    message?: StringFieldUpdateOperationsInput | string
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpdateWithoutAlertsInput = {
    userCognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportUpdateManyWithoutUserNestedInput
    waterReports?: WaterQualityReportUpdateManyWithoutUserNestedInput
    location?: LocationUpdateOneWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutAlertsInput = {
    id?: IntFieldUpdateOperationsInput | number
    userCognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportUncheckedUpdateManyWithoutUserNestedInput
    waterReports?: WaterQualityReportUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateManyWithoutAlertsInput = {
    id?: IntFieldUpdateOperationsInput | number
    userCognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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