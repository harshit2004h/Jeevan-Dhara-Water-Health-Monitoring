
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
 * Model HealthOfficial
 * 
 */
export type HealthOfficial = $Result.DefaultSelection<Prisma.$HealthOfficialPayload>
/**
 * Model Volunteer
 * 
 */
export type Volunteer = $Result.DefaultSelection<Prisma.$VolunteerPayload>
/**
 * Model CommunityUser
 * 
 */
export type CommunityUser = $Result.DefaultSelection<Prisma.$CommunityUserPayload>
/**
 * Model Admin
 * 
 */
export type Admin = $Result.DefaultSelection<Prisma.$AdminPayload>
/**
 * Model HealthReportSelf
 * 
 */
export type HealthReportSelf = $Result.DefaultSelection<Prisma.$HealthReportSelfPayload>
/**
 * Model HealthReportOthers
 * 
 */
export type HealthReportOthers = $Result.DefaultSelection<Prisma.$HealthReportOthersPayload>
/**
 * Model Task
 * 
 */
export type Task = $Result.DefaultSelection<Prisma.$TaskPayload>
/**
 * Model Location
 * 
 */
export type Location = $Result.DefaultSelection<Prisma.$LocationPayload>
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


export const Specialization: {
  GENERAL_PRACTITIONER: 'GENERAL_PRACTITIONER',
  PEDIATRICIAN: 'PEDIATRICIAN',
  CARDIOLOGIST: 'CARDIOLOGIST',
  NEUROLOGIST: 'NEUROLOGIST',
  ORTHOPEDIST: 'ORTHOPEDIST',
  DERMATOLOGIST: 'DERMATOLOGIST',
  GASTROENTEROLOGIST: 'GASTROENTEROLOGIST',
  PSYCHIATRIST: 'PSYCHIATRIST',
  RADIOLOGIST: 'RADIOLOGIST',
  ANESTHESIOLOGIST: 'ANESTHESIOLOGIST',
  EMERGENCY_MEDICINE: 'EMERGENCY_MEDICINE',
  INFECTIOUS_DISEASE: 'INFECTIOUS_DISEASE',
  PUBLIC_HEALTH: 'PUBLIC_HEALTH',
  OTHER: 'OTHER'
};

export type Specialization = (typeof Specialization)[keyof typeof Specialization]


export const Gender: {
  MALE: 'MALE',
  FEMALE: 'FEMALE',
  OTHER: 'OTHER',
  PREFER_NOT_TO_SAY: 'PREFER_NOT_TO_SAY'
};

export type Gender = (typeof Gender)[keyof typeof Gender]


export const ReportStatus: {
  ACTIVE: 'ACTIVE',
  OBSOLETE: 'OBSOLETE'
};

export type ReportStatus = (typeof ReportStatus)[keyof typeof ReportStatus]


export const TaskType: {
  HEALTH_ASSESSMENT: 'HEALTH_ASSESSMENT',
  WATER_QUALITY_CHECK: 'WATER_QUALITY_CHECK',
  DISEASE_OUTBREAK_INVESTIGATION: 'DISEASE_OUTBREAK_INVESTIGATION',
  COMMUNITY_EDUCATION: 'COMMUNITY_EDUCATION',
  EMERGENCY_RESPONSE: 'EMERGENCY_RESPONSE',
  DATA_COLLECTION: 'DATA_COLLECTION',
  EQUIPMENT_MAINTENANCE: 'EQUIPMENT_MAINTENANCE',
  OTHER: 'OTHER'
};

export type TaskType = (typeof TaskType)[keyof typeof TaskType]


export const TaskPriority: {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  URGENT: 'URGENT',
  CRITICAL: 'CRITICAL'
};

export type TaskPriority = (typeof TaskPriority)[keyof typeof TaskPriority]


export const TaskStatus: {
  ASSIGNED: 'ASSIGNED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED'
};

export type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus]


export const WaterTaste: {
  NORMAL: 'NORMAL',
  BITTER: 'BITTER',
  SALTY: 'SALTY',
  METALLIC: 'METALLIC',
  SWEET: 'SWEET',
  CHLORINE_TASTE: 'CHLORINE_TASTE',
  EARTHY: 'EARTHY',
  FISHY: 'FISHY',
  OTHER: 'OTHER'
};

export type WaterTaste = (typeof WaterTaste)[keyof typeof WaterTaste]


export const WaterLooks: {
  CLEAR: 'CLEAR',
  CLOUDY: 'CLOUDY',
  DISCOLORED_YELLOW: 'DISCOLORED_YELLOW',
  DISCOLORED_BROWN: 'DISCOLORED_BROWN',
  DISCOLORED_RED: 'DISCOLORED_RED',
  GREENISH: 'GREENISH',
  FOAMY: 'FOAMY',
  PARTICLES_VISIBLE: 'PARTICLES_VISIBLE',
  OTHER: 'OTHER'
};

export type WaterLooks = (typeof WaterLooks)[keyof typeof WaterLooks]


export const WaterSource: {
  TAP_WATER: 'TAP_WATER',
  WELL_WATER: 'WELL_WATER',
  BOREHOLE: 'BOREHOLE',
  SPRING_WATER: 'SPRING_WATER',
  RIVER_WATER: 'RIVER_WATER',
  LAKE_WATER: 'LAKE_WATER',
  RAINWATER: 'RAINWATER',
  BOTTLED_WATER: 'BOTTLED_WATER',
  TANKER_WATER: 'TANKER_WATER',
  OTHER: 'OTHER'
};

export type WaterSource = (typeof WaterSource)[keyof typeof WaterSource]

}

export type Role = $Enums.Role

export const Role: typeof $Enums.Role

export type Disease = $Enums.Disease

export const Disease: typeof $Enums.Disease

export type Severity = $Enums.Severity

export const Severity: typeof $Enums.Severity

export type Specialization = $Enums.Specialization

export const Specialization: typeof $Enums.Specialization

export type Gender = $Enums.Gender

export const Gender: typeof $Enums.Gender

export type ReportStatus = $Enums.ReportStatus

export const ReportStatus: typeof $Enums.ReportStatus

export type TaskType = $Enums.TaskType

export const TaskType: typeof $Enums.TaskType

export type TaskPriority = $Enums.TaskPriority

export const TaskPriority: typeof $Enums.TaskPriority

export type TaskStatus = $Enums.TaskStatus

export const TaskStatus: typeof $Enums.TaskStatus

export type WaterTaste = $Enums.WaterTaste

export const WaterTaste: typeof $Enums.WaterTaste

export type WaterLooks = $Enums.WaterLooks

export const WaterLooks: typeof $Enums.WaterLooks

export type WaterSource = $Enums.WaterSource

export const WaterSource: typeof $Enums.WaterSource

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more HealthOfficials
 * const healthOfficials = await prisma.healthOfficial.findMany()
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
   * // Fetch zero or more HealthOfficials
   * const healthOfficials = await prisma.healthOfficial.findMany()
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
   * `prisma.healthOfficial`: Exposes CRUD operations for the **HealthOfficial** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more HealthOfficials
    * const healthOfficials = await prisma.healthOfficial.findMany()
    * ```
    */
  get healthOfficial(): Prisma.HealthOfficialDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.volunteer`: Exposes CRUD operations for the **Volunteer** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Volunteers
    * const volunteers = await prisma.volunteer.findMany()
    * ```
    */
  get volunteer(): Prisma.VolunteerDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.communityUser`: Exposes CRUD operations for the **CommunityUser** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CommunityUsers
    * const communityUsers = await prisma.communityUser.findMany()
    * ```
    */
  get communityUser(): Prisma.CommunityUserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.admin`: Exposes CRUD operations for the **Admin** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Admins
    * const admins = await prisma.admin.findMany()
    * ```
    */
  get admin(): Prisma.AdminDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.healthReportSelf`: Exposes CRUD operations for the **HealthReportSelf** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more HealthReportSelves
    * const healthReportSelves = await prisma.healthReportSelf.findMany()
    * ```
    */
  get healthReportSelf(): Prisma.HealthReportSelfDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.healthReportOthers`: Exposes CRUD operations for the **HealthReportOthers** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more HealthReportOthers
    * const healthReportOthers = await prisma.healthReportOthers.findMany()
    * ```
    */
  get healthReportOthers(): Prisma.HealthReportOthersDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.task`: Exposes CRUD operations for the **Task** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Tasks
    * const tasks = await prisma.task.findMany()
    * ```
    */
  get task(): Prisma.TaskDelegate<ExtArgs, ClientOptions>;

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
    HealthOfficial: 'HealthOfficial',
    Volunteer: 'Volunteer',
    CommunityUser: 'CommunityUser',
    Admin: 'Admin',
    HealthReportSelf: 'HealthReportSelf',
    HealthReportOthers: 'HealthReportOthers',
    Task: 'Task',
    Location: 'Location',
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
      modelProps: "healthOfficial" | "volunteer" | "communityUser" | "admin" | "healthReportSelf" | "healthReportOthers" | "task" | "location" | "waterQualityReport" | "locationCluster" | "alert"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      HealthOfficial: {
        payload: Prisma.$HealthOfficialPayload<ExtArgs>
        fields: Prisma.HealthOfficialFieldRefs
        operations: {
          findUnique: {
            args: Prisma.HealthOfficialFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthOfficialPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.HealthOfficialFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthOfficialPayload>
          }
          findFirst: {
            args: Prisma.HealthOfficialFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthOfficialPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.HealthOfficialFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthOfficialPayload>
          }
          findMany: {
            args: Prisma.HealthOfficialFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthOfficialPayload>[]
          }
          create: {
            args: Prisma.HealthOfficialCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthOfficialPayload>
          }
          createMany: {
            args: Prisma.HealthOfficialCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.HealthOfficialCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthOfficialPayload>[]
          }
          delete: {
            args: Prisma.HealthOfficialDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthOfficialPayload>
          }
          update: {
            args: Prisma.HealthOfficialUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthOfficialPayload>
          }
          deleteMany: {
            args: Prisma.HealthOfficialDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.HealthOfficialUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.HealthOfficialUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthOfficialPayload>[]
          }
          upsert: {
            args: Prisma.HealthOfficialUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthOfficialPayload>
          }
          aggregate: {
            args: Prisma.HealthOfficialAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHealthOfficial>
          }
          groupBy: {
            args: Prisma.HealthOfficialGroupByArgs<ExtArgs>
            result: $Utils.Optional<HealthOfficialGroupByOutputType>[]
          }
          count: {
            args: Prisma.HealthOfficialCountArgs<ExtArgs>
            result: $Utils.Optional<HealthOfficialCountAggregateOutputType> | number
          }
        }
      }
      Volunteer: {
        payload: Prisma.$VolunteerPayload<ExtArgs>
        fields: Prisma.VolunteerFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VolunteerFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VolunteerFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>
          }
          findFirst: {
            args: Prisma.VolunteerFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VolunteerFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>
          }
          findMany: {
            args: Prisma.VolunteerFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>[]
          }
          create: {
            args: Prisma.VolunteerCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>
          }
          createMany: {
            args: Prisma.VolunteerCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VolunteerCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>[]
          }
          delete: {
            args: Prisma.VolunteerDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>
          }
          update: {
            args: Prisma.VolunteerUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>
          }
          deleteMany: {
            args: Prisma.VolunteerDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VolunteerUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VolunteerUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>[]
          }
          upsert: {
            args: Prisma.VolunteerUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>
          }
          aggregate: {
            args: Prisma.VolunteerAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVolunteer>
          }
          groupBy: {
            args: Prisma.VolunteerGroupByArgs<ExtArgs>
            result: $Utils.Optional<VolunteerGroupByOutputType>[]
          }
          count: {
            args: Prisma.VolunteerCountArgs<ExtArgs>
            result: $Utils.Optional<VolunteerCountAggregateOutputType> | number
          }
        }
      }
      CommunityUser: {
        payload: Prisma.$CommunityUserPayload<ExtArgs>
        fields: Prisma.CommunityUserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CommunityUserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityUserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CommunityUserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityUserPayload>
          }
          findFirst: {
            args: Prisma.CommunityUserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityUserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CommunityUserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityUserPayload>
          }
          findMany: {
            args: Prisma.CommunityUserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityUserPayload>[]
          }
          create: {
            args: Prisma.CommunityUserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityUserPayload>
          }
          createMany: {
            args: Prisma.CommunityUserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CommunityUserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityUserPayload>[]
          }
          delete: {
            args: Prisma.CommunityUserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityUserPayload>
          }
          update: {
            args: Prisma.CommunityUserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityUserPayload>
          }
          deleteMany: {
            args: Prisma.CommunityUserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CommunityUserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CommunityUserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityUserPayload>[]
          }
          upsert: {
            args: Prisma.CommunityUserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityUserPayload>
          }
          aggregate: {
            args: Prisma.CommunityUserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCommunityUser>
          }
          groupBy: {
            args: Prisma.CommunityUserGroupByArgs<ExtArgs>
            result: $Utils.Optional<CommunityUserGroupByOutputType>[]
          }
          count: {
            args: Prisma.CommunityUserCountArgs<ExtArgs>
            result: $Utils.Optional<CommunityUserCountAggregateOutputType> | number
          }
        }
      }
      Admin: {
        payload: Prisma.$AdminPayload<ExtArgs>
        fields: Prisma.AdminFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AdminFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AdminFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          findFirst: {
            args: Prisma.AdminFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AdminFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          findMany: {
            args: Prisma.AdminFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>[]
          }
          create: {
            args: Prisma.AdminCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          createMany: {
            args: Prisma.AdminCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AdminCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>[]
          }
          delete: {
            args: Prisma.AdminDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          update: {
            args: Prisma.AdminUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          deleteMany: {
            args: Prisma.AdminDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AdminUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AdminUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>[]
          }
          upsert: {
            args: Prisma.AdminUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          aggregate: {
            args: Prisma.AdminAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAdmin>
          }
          groupBy: {
            args: Prisma.AdminGroupByArgs<ExtArgs>
            result: $Utils.Optional<AdminGroupByOutputType>[]
          }
          count: {
            args: Prisma.AdminCountArgs<ExtArgs>
            result: $Utils.Optional<AdminCountAggregateOutputType> | number
          }
        }
      }
      HealthReportSelf: {
        payload: Prisma.$HealthReportSelfPayload<ExtArgs>
        fields: Prisma.HealthReportSelfFieldRefs
        operations: {
          findUnique: {
            args: Prisma.HealthReportSelfFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportSelfPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.HealthReportSelfFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportSelfPayload>
          }
          findFirst: {
            args: Prisma.HealthReportSelfFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportSelfPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.HealthReportSelfFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportSelfPayload>
          }
          findMany: {
            args: Prisma.HealthReportSelfFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportSelfPayload>[]
          }
          create: {
            args: Prisma.HealthReportSelfCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportSelfPayload>
          }
          createMany: {
            args: Prisma.HealthReportSelfCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.HealthReportSelfCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportSelfPayload>[]
          }
          delete: {
            args: Prisma.HealthReportSelfDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportSelfPayload>
          }
          update: {
            args: Prisma.HealthReportSelfUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportSelfPayload>
          }
          deleteMany: {
            args: Prisma.HealthReportSelfDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.HealthReportSelfUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.HealthReportSelfUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportSelfPayload>[]
          }
          upsert: {
            args: Prisma.HealthReportSelfUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportSelfPayload>
          }
          aggregate: {
            args: Prisma.HealthReportSelfAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHealthReportSelf>
          }
          groupBy: {
            args: Prisma.HealthReportSelfGroupByArgs<ExtArgs>
            result: $Utils.Optional<HealthReportSelfGroupByOutputType>[]
          }
          count: {
            args: Prisma.HealthReportSelfCountArgs<ExtArgs>
            result: $Utils.Optional<HealthReportSelfCountAggregateOutputType> | number
          }
        }
      }
      HealthReportOthers: {
        payload: Prisma.$HealthReportOthersPayload<ExtArgs>
        fields: Prisma.HealthReportOthersFieldRefs
        operations: {
          findUnique: {
            args: Prisma.HealthReportOthersFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportOthersPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.HealthReportOthersFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportOthersPayload>
          }
          findFirst: {
            args: Prisma.HealthReportOthersFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportOthersPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.HealthReportOthersFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportOthersPayload>
          }
          findMany: {
            args: Prisma.HealthReportOthersFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportOthersPayload>[]
          }
          create: {
            args: Prisma.HealthReportOthersCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportOthersPayload>
          }
          createMany: {
            args: Prisma.HealthReportOthersCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.HealthReportOthersCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportOthersPayload>[]
          }
          delete: {
            args: Prisma.HealthReportOthersDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportOthersPayload>
          }
          update: {
            args: Prisma.HealthReportOthersUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportOthersPayload>
          }
          deleteMany: {
            args: Prisma.HealthReportOthersDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.HealthReportOthersUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.HealthReportOthersUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportOthersPayload>[]
          }
          upsert: {
            args: Prisma.HealthReportOthersUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthReportOthersPayload>
          }
          aggregate: {
            args: Prisma.HealthReportOthersAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHealthReportOthers>
          }
          groupBy: {
            args: Prisma.HealthReportOthersGroupByArgs<ExtArgs>
            result: $Utils.Optional<HealthReportOthersGroupByOutputType>[]
          }
          count: {
            args: Prisma.HealthReportOthersCountArgs<ExtArgs>
            result: $Utils.Optional<HealthReportOthersCountAggregateOutputType> | number
          }
        }
      }
      Task: {
        payload: Prisma.$TaskPayload<ExtArgs>
        fields: Prisma.TaskFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TaskFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TaskFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>
          }
          findFirst: {
            args: Prisma.TaskFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TaskFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>
          }
          findMany: {
            args: Prisma.TaskFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>[]
          }
          create: {
            args: Prisma.TaskCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>
          }
          createMany: {
            args: Prisma.TaskCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TaskCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>[]
          }
          delete: {
            args: Prisma.TaskDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>
          }
          update: {
            args: Prisma.TaskUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>
          }
          deleteMany: {
            args: Prisma.TaskDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TaskUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TaskUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>[]
          }
          upsert: {
            args: Prisma.TaskUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaskPayload>
          }
          aggregate: {
            args: Prisma.TaskAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTask>
          }
          groupBy: {
            args: Prisma.TaskGroupByArgs<ExtArgs>
            result: $Utils.Optional<TaskGroupByOutputType>[]
          }
          count: {
            args: Prisma.TaskCountArgs<ExtArgs>
            result: $Utils.Optional<TaskCountAggregateOutputType> | number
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
    healthOfficial?: HealthOfficialOmit
    volunteer?: VolunteerOmit
    communityUser?: CommunityUserOmit
    admin?: AdminOmit
    healthReportSelf?: HealthReportSelfOmit
    healthReportOthers?: HealthReportOthersOmit
    task?: TaskOmit
    location?: LocationOmit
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
   * Count Type HealthOfficialCountOutputType
   */

  export type HealthOfficialCountOutputType = {
    reports: number
    tasks: number
    waterQualityReports: number
  }

  export type HealthOfficialCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    reports?: boolean | HealthOfficialCountOutputTypeCountReportsArgs
    tasks?: boolean | HealthOfficialCountOutputTypeCountTasksArgs
    waterQualityReports?: boolean | HealthOfficialCountOutputTypeCountWaterQualityReportsArgs
  }

  // Custom InputTypes
  /**
   * HealthOfficialCountOutputType without action
   */
  export type HealthOfficialCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficialCountOutputType
     */
    select?: HealthOfficialCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * HealthOfficialCountOutputType without action
   */
  export type HealthOfficialCountOutputTypeCountReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthReportSelfWhereInput
  }

  /**
   * HealthOfficialCountOutputType without action
   */
  export type HealthOfficialCountOutputTypeCountTasksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TaskWhereInput
  }

  /**
   * HealthOfficialCountOutputType without action
   */
  export type HealthOfficialCountOutputTypeCountWaterQualityReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WaterQualityReportWhereInput
  }


  /**
   * Count Type VolunteerCountOutputType
   */

  export type VolunteerCountOutputType = {
    tasks: number
    reports: number
    healthReportOthers: number
    waterQualityReports: number
  }

  export type VolunteerCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tasks?: boolean | VolunteerCountOutputTypeCountTasksArgs
    reports?: boolean | VolunteerCountOutputTypeCountReportsArgs
    healthReportOthers?: boolean | VolunteerCountOutputTypeCountHealthReportOthersArgs
    waterQualityReports?: boolean | VolunteerCountOutputTypeCountWaterQualityReportsArgs
  }

  // Custom InputTypes
  /**
   * VolunteerCountOutputType without action
   */
  export type VolunteerCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VolunteerCountOutputType
     */
    select?: VolunteerCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * VolunteerCountOutputType without action
   */
  export type VolunteerCountOutputTypeCountTasksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TaskWhereInput
  }

  /**
   * VolunteerCountOutputType without action
   */
  export type VolunteerCountOutputTypeCountReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthReportSelfWhereInput
  }

  /**
   * VolunteerCountOutputType without action
   */
  export type VolunteerCountOutputTypeCountHealthReportOthersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthReportOthersWhereInput
  }

  /**
   * VolunteerCountOutputType without action
   */
  export type VolunteerCountOutputTypeCountWaterQualityReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WaterQualityReportWhereInput
  }


  /**
   * Count Type CommunityUserCountOutputType
   */

  export type CommunityUserCountOutputType = {
    reports: number
    waterQualityReports: number
  }

  export type CommunityUserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    reports?: boolean | CommunityUserCountOutputTypeCountReportsArgs
    waterQualityReports?: boolean | CommunityUserCountOutputTypeCountWaterQualityReportsArgs
  }

  // Custom InputTypes
  /**
   * CommunityUserCountOutputType without action
   */
  export type CommunityUserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityUserCountOutputType
     */
    select?: CommunityUserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CommunityUserCountOutputType without action
   */
  export type CommunityUserCountOutputTypeCountReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthReportSelfWhereInput
  }

  /**
   * CommunityUserCountOutputType without action
   */
  export type CommunityUserCountOutputTypeCountWaterQualityReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WaterQualityReportWhereInput
  }


  /**
   * Count Type LocationCountOutputType
   */

  export type LocationCountOutputType = {
    WaterQualityReport: number
    healthOfficials: number
    hospitalHealthOfficials: number
    volunteers: number
    communityUsers: number
    admins: number
    tasks: number
    healthReportOthers: number
  }

  export type LocationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    WaterQualityReport?: boolean | LocationCountOutputTypeCountWaterQualityReportArgs
    healthOfficials?: boolean | LocationCountOutputTypeCountHealthOfficialsArgs
    hospitalHealthOfficials?: boolean | LocationCountOutputTypeCountHospitalHealthOfficialsArgs
    volunteers?: boolean | LocationCountOutputTypeCountVolunteersArgs
    communityUsers?: boolean | LocationCountOutputTypeCountCommunityUsersArgs
    admins?: boolean | LocationCountOutputTypeCountAdminsArgs
    tasks?: boolean | LocationCountOutputTypeCountTasksArgs
    healthReportOthers?: boolean | LocationCountOutputTypeCountHealthReportOthersArgs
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
  export type LocationCountOutputTypeCountWaterQualityReportArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WaterQualityReportWhereInput
  }

  /**
   * LocationCountOutputType without action
   */
  export type LocationCountOutputTypeCountHealthOfficialsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthOfficialWhereInput
  }

  /**
   * LocationCountOutputType without action
   */
  export type LocationCountOutputTypeCountHospitalHealthOfficialsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthOfficialWhereInput
  }

  /**
   * LocationCountOutputType without action
   */
  export type LocationCountOutputTypeCountVolunteersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VolunteerWhereInput
  }

  /**
   * LocationCountOutputType without action
   */
  export type LocationCountOutputTypeCountCommunityUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommunityUserWhereInput
  }

  /**
   * LocationCountOutputType without action
   */
  export type LocationCountOutputTypeCountAdminsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdminWhereInput
  }

  /**
   * LocationCountOutputType without action
   */
  export type LocationCountOutputTypeCountTasksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TaskWhereInput
  }

  /**
   * LocationCountOutputType without action
   */
  export type LocationCountOutputTypeCountHealthReportOthersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthReportOthersWhereInput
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
   * Models
   */

  /**
   * Model HealthOfficial
   */

  export type AggregateHealthOfficial = {
    _count: HealthOfficialCountAggregateOutputType | null
    _avg: HealthOfficialAvgAggregateOutputType | null
    _sum: HealthOfficialSumAggregateOutputType | null
    _min: HealthOfficialMinAggregateOutputType | null
    _max: HealthOfficialMaxAggregateOutputType | null
  }

  export type HealthOfficialAvgAggregateOutputType = {
    id: number | null
    age: number | null
    locationId: number | null
    hospitalLocationId: number | null
    bedsAvailable: number | null
    doctorsAvailable: number | null
    emergencyWardsAvailable: number | null
  }

  export type HealthOfficialSumAggregateOutputType = {
    id: number | null
    age: number | null
    locationId: number | null
    hospitalLocationId: number | null
    bedsAvailable: number | null
    doctorsAvailable: number | null
    emergencyWardsAvailable: number | null
  }

  export type HealthOfficialMinAggregateOutputType = {
    id: number | null
    cognitoId: string | null
    name: string | null
    email: string | null
    role: $Enums.Role | null
    phone: string | null
    abhaId: string | null
    age: number | null
    locationId: number | null
    licenseNumber: string | null
    hospitalName: string | null
    hospitalLocationId: number | null
    bedsAvailable: number | null
    doctorsAvailable: number | null
    emergencyContact: string | null
    emergencyWardsAvailable: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type HealthOfficialMaxAggregateOutputType = {
    id: number | null
    cognitoId: string | null
    name: string | null
    email: string | null
    role: $Enums.Role | null
    phone: string | null
    abhaId: string | null
    age: number | null
    locationId: number | null
    licenseNumber: string | null
    hospitalName: string | null
    hospitalLocationId: number | null
    bedsAvailable: number | null
    doctorsAvailable: number | null
    emergencyContact: string | null
    emergencyWardsAvailable: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type HealthOfficialCountAggregateOutputType = {
    id: number
    cognitoId: number
    name: number
    email: number
    role: number
    phone: number
    abhaId: number
    age: number
    locationId: number
    licenseNumber: number
    hospitalName: number
    hospitalLocationId: number
    bedsAvailable: number
    specialization: number
    doctorsAvailable: number
    emergencyContact: number
    emergencyWardsAvailable: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type HealthOfficialAvgAggregateInputType = {
    id?: true
    age?: true
    locationId?: true
    hospitalLocationId?: true
    bedsAvailable?: true
    doctorsAvailable?: true
    emergencyWardsAvailable?: true
  }

  export type HealthOfficialSumAggregateInputType = {
    id?: true
    age?: true
    locationId?: true
    hospitalLocationId?: true
    bedsAvailable?: true
    doctorsAvailable?: true
    emergencyWardsAvailable?: true
  }

  export type HealthOfficialMinAggregateInputType = {
    id?: true
    cognitoId?: true
    name?: true
    email?: true
    role?: true
    phone?: true
    abhaId?: true
    age?: true
    locationId?: true
    licenseNumber?: true
    hospitalName?: true
    hospitalLocationId?: true
    bedsAvailable?: true
    doctorsAvailable?: true
    emergencyContact?: true
    emergencyWardsAvailable?: true
    createdAt?: true
    updatedAt?: true
  }

  export type HealthOfficialMaxAggregateInputType = {
    id?: true
    cognitoId?: true
    name?: true
    email?: true
    role?: true
    phone?: true
    abhaId?: true
    age?: true
    locationId?: true
    licenseNumber?: true
    hospitalName?: true
    hospitalLocationId?: true
    bedsAvailable?: true
    doctorsAvailable?: true
    emergencyContact?: true
    emergencyWardsAvailable?: true
    createdAt?: true
    updatedAt?: true
  }

  export type HealthOfficialCountAggregateInputType = {
    id?: true
    cognitoId?: true
    name?: true
    email?: true
    role?: true
    phone?: true
    abhaId?: true
    age?: true
    locationId?: true
    licenseNumber?: true
    hospitalName?: true
    hospitalLocationId?: true
    bedsAvailable?: true
    specialization?: true
    doctorsAvailable?: true
    emergencyContact?: true
    emergencyWardsAvailable?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type HealthOfficialAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthOfficial to aggregate.
     */
    where?: HealthOfficialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthOfficials to fetch.
     */
    orderBy?: HealthOfficialOrderByWithRelationInput | HealthOfficialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: HealthOfficialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthOfficials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthOfficials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned HealthOfficials
    **/
    _count?: true | HealthOfficialCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: HealthOfficialAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: HealthOfficialSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: HealthOfficialMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: HealthOfficialMaxAggregateInputType
  }

  export type GetHealthOfficialAggregateType<T extends HealthOfficialAggregateArgs> = {
        [P in keyof T & keyof AggregateHealthOfficial]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHealthOfficial[P]>
      : GetScalarType<T[P], AggregateHealthOfficial[P]>
  }




  export type HealthOfficialGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthOfficialWhereInput
    orderBy?: HealthOfficialOrderByWithAggregationInput | HealthOfficialOrderByWithAggregationInput[]
    by: HealthOfficialScalarFieldEnum[] | HealthOfficialScalarFieldEnum
    having?: HealthOfficialScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: HealthOfficialCountAggregateInputType | true
    _avg?: HealthOfficialAvgAggregateInputType
    _sum?: HealthOfficialSumAggregateInputType
    _min?: HealthOfficialMinAggregateInputType
    _max?: HealthOfficialMaxAggregateInputType
  }

  export type HealthOfficialGroupByOutputType = {
    id: number
    cognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    abhaId: string | null
    age: number | null
    locationId: number
    licenseNumber: string | null
    hospitalName: string | null
    hospitalLocationId: number | null
    bedsAvailable: number | null
    specialization: $Enums.Specialization[]
    doctorsAvailable: number | null
    emergencyContact: string | null
    emergencyWardsAvailable: number | null
    createdAt: Date
    updatedAt: Date
    _count: HealthOfficialCountAggregateOutputType | null
    _avg: HealthOfficialAvgAggregateOutputType | null
    _sum: HealthOfficialSumAggregateOutputType | null
    _min: HealthOfficialMinAggregateOutputType | null
    _max: HealthOfficialMaxAggregateOutputType | null
  }

  type GetHealthOfficialGroupByPayload<T extends HealthOfficialGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<HealthOfficialGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof HealthOfficialGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], HealthOfficialGroupByOutputType[P]>
            : GetScalarType<T[P], HealthOfficialGroupByOutputType[P]>
        }
      >
    >


  export type HealthOfficialSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    abhaId?: boolean
    age?: boolean
    locationId?: boolean
    licenseNumber?: boolean
    hospitalName?: boolean
    hospitalLocationId?: boolean
    bedsAvailable?: boolean
    specialization?: boolean
    doctorsAvailable?: boolean
    emergencyContact?: boolean
    emergencyWardsAvailable?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
    hospitalLocation?: boolean | HealthOfficial$hospitalLocationArgs<ExtArgs>
    reports?: boolean | HealthOfficial$reportsArgs<ExtArgs>
    tasks?: boolean | HealthOfficial$tasksArgs<ExtArgs>
    waterQualityReports?: boolean | HealthOfficial$waterQualityReportsArgs<ExtArgs>
    _count?: boolean | HealthOfficialCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["healthOfficial"]>

  export type HealthOfficialSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    abhaId?: boolean
    age?: boolean
    locationId?: boolean
    licenseNumber?: boolean
    hospitalName?: boolean
    hospitalLocationId?: boolean
    bedsAvailable?: boolean
    specialization?: boolean
    doctorsAvailable?: boolean
    emergencyContact?: boolean
    emergencyWardsAvailable?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
    hospitalLocation?: boolean | HealthOfficial$hospitalLocationArgs<ExtArgs>
  }, ExtArgs["result"]["healthOfficial"]>

  export type HealthOfficialSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    abhaId?: boolean
    age?: boolean
    locationId?: boolean
    licenseNumber?: boolean
    hospitalName?: boolean
    hospitalLocationId?: boolean
    bedsAvailable?: boolean
    specialization?: boolean
    doctorsAvailable?: boolean
    emergencyContact?: boolean
    emergencyWardsAvailable?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
    hospitalLocation?: boolean | HealthOfficial$hospitalLocationArgs<ExtArgs>
  }, ExtArgs["result"]["healthOfficial"]>

  export type HealthOfficialSelectScalar = {
    id?: boolean
    cognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    abhaId?: boolean
    age?: boolean
    locationId?: boolean
    licenseNumber?: boolean
    hospitalName?: boolean
    hospitalLocationId?: boolean
    bedsAvailable?: boolean
    specialization?: boolean
    doctorsAvailable?: boolean
    emergencyContact?: boolean
    emergencyWardsAvailable?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type HealthOfficialOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "cognitoId" | "name" | "email" | "role" | "phone" | "abhaId" | "age" | "locationId" | "licenseNumber" | "hospitalName" | "hospitalLocationId" | "bedsAvailable" | "specialization" | "doctorsAvailable" | "emergencyContact" | "emergencyWardsAvailable" | "createdAt" | "updatedAt", ExtArgs["result"]["healthOfficial"]>
  export type HealthOfficialInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
    hospitalLocation?: boolean | HealthOfficial$hospitalLocationArgs<ExtArgs>
    reports?: boolean | HealthOfficial$reportsArgs<ExtArgs>
    tasks?: boolean | HealthOfficial$tasksArgs<ExtArgs>
    waterQualityReports?: boolean | HealthOfficial$waterQualityReportsArgs<ExtArgs>
    _count?: boolean | HealthOfficialCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type HealthOfficialIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
    hospitalLocation?: boolean | HealthOfficial$hospitalLocationArgs<ExtArgs>
  }
  export type HealthOfficialIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
    hospitalLocation?: boolean | HealthOfficial$hospitalLocationArgs<ExtArgs>
  }

  export type $HealthOfficialPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "HealthOfficial"
    objects: {
      location: Prisma.$LocationPayload<ExtArgs>
      hospitalLocation: Prisma.$LocationPayload<ExtArgs> | null
      reports: Prisma.$HealthReportSelfPayload<ExtArgs>[]
      tasks: Prisma.$TaskPayload<ExtArgs>[]
      waterQualityReports: Prisma.$WaterQualityReportPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      cognitoId: string
      name: string
      email: string
      role: $Enums.Role
      phone: string
      abhaId: string | null
      age: number | null
      locationId: number
      licenseNumber: string | null
      hospitalName: string | null
      hospitalLocationId: number | null
      bedsAvailable: number | null
      specialization: $Enums.Specialization[]
      doctorsAvailable: number | null
      emergencyContact: string | null
      emergencyWardsAvailable: number | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["healthOfficial"]>
    composites: {}
  }

  type HealthOfficialGetPayload<S extends boolean | null | undefined | HealthOfficialDefaultArgs> = $Result.GetResult<Prisma.$HealthOfficialPayload, S>

  type HealthOfficialCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<HealthOfficialFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: HealthOfficialCountAggregateInputType | true
    }

  export interface HealthOfficialDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['HealthOfficial'], meta: { name: 'HealthOfficial' } }
    /**
     * Find zero or one HealthOfficial that matches the filter.
     * @param {HealthOfficialFindUniqueArgs} args - Arguments to find a HealthOfficial
     * @example
     * // Get one HealthOfficial
     * const healthOfficial = await prisma.healthOfficial.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends HealthOfficialFindUniqueArgs>(args: SelectSubset<T, HealthOfficialFindUniqueArgs<ExtArgs>>): Prisma__HealthOfficialClient<$Result.GetResult<Prisma.$HealthOfficialPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one HealthOfficial that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {HealthOfficialFindUniqueOrThrowArgs} args - Arguments to find a HealthOfficial
     * @example
     * // Get one HealthOfficial
     * const healthOfficial = await prisma.healthOfficial.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends HealthOfficialFindUniqueOrThrowArgs>(args: SelectSubset<T, HealthOfficialFindUniqueOrThrowArgs<ExtArgs>>): Prisma__HealthOfficialClient<$Result.GetResult<Prisma.$HealthOfficialPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first HealthOfficial that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthOfficialFindFirstArgs} args - Arguments to find a HealthOfficial
     * @example
     * // Get one HealthOfficial
     * const healthOfficial = await prisma.healthOfficial.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends HealthOfficialFindFirstArgs>(args?: SelectSubset<T, HealthOfficialFindFirstArgs<ExtArgs>>): Prisma__HealthOfficialClient<$Result.GetResult<Prisma.$HealthOfficialPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first HealthOfficial that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthOfficialFindFirstOrThrowArgs} args - Arguments to find a HealthOfficial
     * @example
     * // Get one HealthOfficial
     * const healthOfficial = await prisma.healthOfficial.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends HealthOfficialFindFirstOrThrowArgs>(args?: SelectSubset<T, HealthOfficialFindFirstOrThrowArgs<ExtArgs>>): Prisma__HealthOfficialClient<$Result.GetResult<Prisma.$HealthOfficialPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more HealthOfficials that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthOfficialFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all HealthOfficials
     * const healthOfficials = await prisma.healthOfficial.findMany()
     * 
     * // Get first 10 HealthOfficials
     * const healthOfficials = await prisma.healthOfficial.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const healthOfficialWithIdOnly = await prisma.healthOfficial.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends HealthOfficialFindManyArgs>(args?: SelectSubset<T, HealthOfficialFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthOfficialPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a HealthOfficial.
     * @param {HealthOfficialCreateArgs} args - Arguments to create a HealthOfficial.
     * @example
     * // Create one HealthOfficial
     * const HealthOfficial = await prisma.healthOfficial.create({
     *   data: {
     *     // ... data to create a HealthOfficial
     *   }
     * })
     * 
     */
    create<T extends HealthOfficialCreateArgs>(args: SelectSubset<T, HealthOfficialCreateArgs<ExtArgs>>): Prisma__HealthOfficialClient<$Result.GetResult<Prisma.$HealthOfficialPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many HealthOfficials.
     * @param {HealthOfficialCreateManyArgs} args - Arguments to create many HealthOfficials.
     * @example
     * // Create many HealthOfficials
     * const healthOfficial = await prisma.healthOfficial.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends HealthOfficialCreateManyArgs>(args?: SelectSubset<T, HealthOfficialCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many HealthOfficials and returns the data saved in the database.
     * @param {HealthOfficialCreateManyAndReturnArgs} args - Arguments to create many HealthOfficials.
     * @example
     * // Create many HealthOfficials
     * const healthOfficial = await prisma.healthOfficial.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many HealthOfficials and only return the `id`
     * const healthOfficialWithIdOnly = await prisma.healthOfficial.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends HealthOfficialCreateManyAndReturnArgs>(args?: SelectSubset<T, HealthOfficialCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthOfficialPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a HealthOfficial.
     * @param {HealthOfficialDeleteArgs} args - Arguments to delete one HealthOfficial.
     * @example
     * // Delete one HealthOfficial
     * const HealthOfficial = await prisma.healthOfficial.delete({
     *   where: {
     *     // ... filter to delete one HealthOfficial
     *   }
     * })
     * 
     */
    delete<T extends HealthOfficialDeleteArgs>(args: SelectSubset<T, HealthOfficialDeleteArgs<ExtArgs>>): Prisma__HealthOfficialClient<$Result.GetResult<Prisma.$HealthOfficialPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one HealthOfficial.
     * @param {HealthOfficialUpdateArgs} args - Arguments to update one HealthOfficial.
     * @example
     * // Update one HealthOfficial
     * const healthOfficial = await prisma.healthOfficial.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends HealthOfficialUpdateArgs>(args: SelectSubset<T, HealthOfficialUpdateArgs<ExtArgs>>): Prisma__HealthOfficialClient<$Result.GetResult<Prisma.$HealthOfficialPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more HealthOfficials.
     * @param {HealthOfficialDeleteManyArgs} args - Arguments to filter HealthOfficials to delete.
     * @example
     * // Delete a few HealthOfficials
     * const { count } = await prisma.healthOfficial.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends HealthOfficialDeleteManyArgs>(args?: SelectSubset<T, HealthOfficialDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HealthOfficials.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthOfficialUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many HealthOfficials
     * const healthOfficial = await prisma.healthOfficial.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends HealthOfficialUpdateManyArgs>(args: SelectSubset<T, HealthOfficialUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HealthOfficials and returns the data updated in the database.
     * @param {HealthOfficialUpdateManyAndReturnArgs} args - Arguments to update many HealthOfficials.
     * @example
     * // Update many HealthOfficials
     * const healthOfficial = await prisma.healthOfficial.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more HealthOfficials and only return the `id`
     * const healthOfficialWithIdOnly = await prisma.healthOfficial.updateManyAndReturn({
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
    updateManyAndReturn<T extends HealthOfficialUpdateManyAndReturnArgs>(args: SelectSubset<T, HealthOfficialUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthOfficialPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one HealthOfficial.
     * @param {HealthOfficialUpsertArgs} args - Arguments to update or create a HealthOfficial.
     * @example
     * // Update or create a HealthOfficial
     * const healthOfficial = await prisma.healthOfficial.upsert({
     *   create: {
     *     // ... data to create a HealthOfficial
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the HealthOfficial we want to update
     *   }
     * })
     */
    upsert<T extends HealthOfficialUpsertArgs>(args: SelectSubset<T, HealthOfficialUpsertArgs<ExtArgs>>): Prisma__HealthOfficialClient<$Result.GetResult<Prisma.$HealthOfficialPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of HealthOfficials.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthOfficialCountArgs} args - Arguments to filter HealthOfficials to count.
     * @example
     * // Count the number of HealthOfficials
     * const count = await prisma.healthOfficial.count({
     *   where: {
     *     // ... the filter for the HealthOfficials we want to count
     *   }
     * })
    **/
    count<T extends HealthOfficialCountArgs>(
      args?: Subset<T, HealthOfficialCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], HealthOfficialCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a HealthOfficial.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthOfficialAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends HealthOfficialAggregateArgs>(args: Subset<T, HealthOfficialAggregateArgs>): Prisma.PrismaPromise<GetHealthOfficialAggregateType<T>>

    /**
     * Group by HealthOfficial.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthOfficialGroupByArgs} args - Group by arguments.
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
      T extends HealthOfficialGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: HealthOfficialGroupByArgs['orderBy'] }
        : { orderBy?: HealthOfficialGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, HealthOfficialGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHealthOfficialGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the HealthOfficial model
   */
  readonly fields: HealthOfficialFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for HealthOfficial.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__HealthOfficialClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    location<T extends LocationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, LocationDefaultArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    hospitalLocation<T extends HealthOfficial$hospitalLocationArgs<ExtArgs> = {}>(args?: Subset<T, HealthOfficial$hospitalLocationArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    reports<T extends HealthOfficial$reportsArgs<ExtArgs> = {}>(args?: Subset<T, HealthOfficial$reportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthReportSelfPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tasks<T extends HealthOfficial$tasksArgs<ExtArgs> = {}>(args?: Subset<T, HealthOfficial$tasksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    waterQualityReports<T extends HealthOfficial$waterQualityReportsArgs<ExtArgs> = {}>(args?: Subset<T, HealthOfficial$waterQualityReportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the HealthOfficial model
   */
  interface HealthOfficialFieldRefs {
    readonly id: FieldRef<"HealthOfficial", 'Int'>
    readonly cognitoId: FieldRef<"HealthOfficial", 'String'>
    readonly name: FieldRef<"HealthOfficial", 'String'>
    readonly email: FieldRef<"HealthOfficial", 'String'>
    readonly role: FieldRef<"HealthOfficial", 'Role'>
    readonly phone: FieldRef<"HealthOfficial", 'String'>
    readonly abhaId: FieldRef<"HealthOfficial", 'String'>
    readonly age: FieldRef<"HealthOfficial", 'Int'>
    readonly locationId: FieldRef<"HealthOfficial", 'Int'>
    readonly licenseNumber: FieldRef<"HealthOfficial", 'String'>
    readonly hospitalName: FieldRef<"HealthOfficial", 'String'>
    readonly hospitalLocationId: FieldRef<"HealthOfficial", 'Int'>
    readonly bedsAvailable: FieldRef<"HealthOfficial", 'Int'>
    readonly specialization: FieldRef<"HealthOfficial", 'Specialization[]'>
    readonly doctorsAvailable: FieldRef<"HealthOfficial", 'Int'>
    readonly emergencyContact: FieldRef<"HealthOfficial", 'String'>
    readonly emergencyWardsAvailable: FieldRef<"HealthOfficial", 'Int'>
    readonly createdAt: FieldRef<"HealthOfficial", 'DateTime'>
    readonly updatedAt: FieldRef<"HealthOfficial", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * HealthOfficial findUnique
   */
  export type HealthOfficialFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficial
     */
    select?: HealthOfficialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthOfficial
     */
    omit?: HealthOfficialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthOfficialInclude<ExtArgs> | null
    /**
     * Filter, which HealthOfficial to fetch.
     */
    where: HealthOfficialWhereUniqueInput
  }

  /**
   * HealthOfficial findUniqueOrThrow
   */
  export type HealthOfficialFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficial
     */
    select?: HealthOfficialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthOfficial
     */
    omit?: HealthOfficialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthOfficialInclude<ExtArgs> | null
    /**
     * Filter, which HealthOfficial to fetch.
     */
    where: HealthOfficialWhereUniqueInput
  }

  /**
   * HealthOfficial findFirst
   */
  export type HealthOfficialFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficial
     */
    select?: HealthOfficialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthOfficial
     */
    omit?: HealthOfficialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthOfficialInclude<ExtArgs> | null
    /**
     * Filter, which HealthOfficial to fetch.
     */
    where?: HealthOfficialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthOfficials to fetch.
     */
    orderBy?: HealthOfficialOrderByWithRelationInput | HealthOfficialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthOfficials.
     */
    cursor?: HealthOfficialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthOfficials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthOfficials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthOfficials.
     */
    distinct?: HealthOfficialScalarFieldEnum | HealthOfficialScalarFieldEnum[]
  }

  /**
   * HealthOfficial findFirstOrThrow
   */
  export type HealthOfficialFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficial
     */
    select?: HealthOfficialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthOfficial
     */
    omit?: HealthOfficialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthOfficialInclude<ExtArgs> | null
    /**
     * Filter, which HealthOfficial to fetch.
     */
    where?: HealthOfficialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthOfficials to fetch.
     */
    orderBy?: HealthOfficialOrderByWithRelationInput | HealthOfficialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthOfficials.
     */
    cursor?: HealthOfficialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthOfficials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthOfficials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthOfficials.
     */
    distinct?: HealthOfficialScalarFieldEnum | HealthOfficialScalarFieldEnum[]
  }

  /**
   * HealthOfficial findMany
   */
  export type HealthOfficialFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficial
     */
    select?: HealthOfficialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthOfficial
     */
    omit?: HealthOfficialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthOfficialInclude<ExtArgs> | null
    /**
     * Filter, which HealthOfficials to fetch.
     */
    where?: HealthOfficialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthOfficials to fetch.
     */
    orderBy?: HealthOfficialOrderByWithRelationInput | HealthOfficialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing HealthOfficials.
     */
    cursor?: HealthOfficialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthOfficials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthOfficials.
     */
    skip?: number
    distinct?: HealthOfficialScalarFieldEnum | HealthOfficialScalarFieldEnum[]
  }

  /**
   * HealthOfficial create
   */
  export type HealthOfficialCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficial
     */
    select?: HealthOfficialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthOfficial
     */
    omit?: HealthOfficialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthOfficialInclude<ExtArgs> | null
    /**
     * The data needed to create a HealthOfficial.
     */
    data: XOR<HealthOfficialCreateInput, HealthOfficialUncheckedCreateInput>
  }

  /**
   * HealthOfficial createMany
   */
  export type HealthOfficialCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many HealthOfficials.
     */
    data: HealthOfficialCreateManyInput | HealthOfficialCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * HealthOfficial createManyAndReturn
   */
  export type HealthOfficialCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficial
     */
    select?: HealthOfficialSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the HealthOfficial
     */
    omit?: HealthOfficialOmit<ExtArgs> | null
    /**
     * The data used to create many HealthOfficials.
     */
    data: HealthOfficialCreateManyInput | HealthOfficialCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthOfficialIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * HealthOfficial update
   */
  export type HealthOfficialUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficial
     */
    select?: HealthOfficialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthOfficial
     */
    omit?: HealthOfficialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthOfficialInclude<ExtArgs> | null
    /**
     * The data needed to update a HealthOfficial.
     */
    data: XOR<HealthOfficialUpdateInput, HealthOfficialUncheckedUpdateInput>
    /**
     * Choose, which HealthOfficial to update.
     */
    where: HealthOfficialWhereUniqueInput
  }

  /**
   * HealthOfficial updateMany
   */
  export type HealthOfficialUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update HealthOfficials.
     */
    data: XOR<HealthOfficialUpdateManyMutationInput, HealthOfficialUncheckedUpdateManyInput>
    /**
     * Filter which HealthOfficials to update
     */
    where?: HealthOfficialWhereInput
    /**
     * Limit how many HealthOfficials to update.
     */
    limit?: number
  }

  /**
   * HealthOfficial updateManyAndReturn
   */
  export type HealthOfficialUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficial
     */
    select?: HealthOfficialSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the HealthOfficial
     */
    omit?: HealthOfficialOmit<ExtArgs> | null
    /**
     * The data used to update HealthOfficials.
     */
    data: XOR<HealthOfficialUpdateManyMutationInput, HealthOfficialUncheckedUpdateManyInput>
    /**
     * Filter which HealthOfficials to update
     */
    where?: HealthOfficialWhereInput
    /**
     * Limit how many HealthOfficials to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthOfficialIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * HealthOfficial upsert
   */
  export type HealthOfficialUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficial
     */
    select?: HealthOfficialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthOfficial
     */
    omit?: HealthOfficialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthOfficialInclude<ExtArgs> | null
    /**
     * The filter to search for the HealthOfficial to update in case it exists.
     */
    where: HealthOfficialWhereUniqueInput
    /**
     * In case the HealthOfficial found by the `where` argument doesn't exist, create a new HealthOfficial with this data.
     */
    create: XOR<HealthOfficialCreateInput, HealthOfficialUncheckedCreateInput>
    /**
     * In case the HealthOfficial was found with the provided `where` argument, update it with this data.
     */
    update: XOR<HealthOfficialUpdateInput, HealthOfficialUncheckedUpdateInput>
  }

  /**
   * HealthOfficial delete
   */
  export type HealthOfficialDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficial
     */
    select?: HealthOfficialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthOfficial
     */
    omit?: HealthOfficialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthOfficialInclude<ExtArgs> | null
    /**
     * Filter which HealthOfficial to delete.
     */
    where: HealthOfficialWhereUniqueInput
  }

  /**
   * HealthOfficial deleteMany
   */
  export type HealthOfficialDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthOfficials to delete
     */
    where?: HealthOfficialWhereInput
    /**
     * Limit how many HealthOfficials to delete.
     */
    limit?: number
  }

  /**
   * HealthOfficial.hospitalLocation
   */
  export type HealthOfficial$hospitalLocationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
   * HealthOfficial.reports
   */
  export type HealthOfficial$reportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportSelf
     */
    select?: HealthReportSelfSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportSelf
     */
    omit?: HealthReportSelfOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportSelfInclude<ExtArgs> | null
    where?: HealthReportSelfWhereInput
    orderBy?: HealthReportSelfOrderByWithRelationInput | HealthReportSelfOrderByWithRelationInput[]
    cursor?: HealthReportSelfWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HealthReportSelfScalarFieldEnum | HealthReportSelfScalarFieldEnum[]
  }

  /**
   * HealthOfficial.tasks
   */
  export type HealthOfficial$tasksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    where?: TaskWhereInput
    orderBy?: TaskOrderByWithRelationInput | TaskOrderByWithRelationInput[]
    cursor?: TaskWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TaskScalarFieldEnum | TaskScalarFieldEnum[]
  }

  /**
   * HealthOfficial.waterQualityReports
   */
  export type HealthOfficial$waterQualityReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
   * HealthOfficial without action
   */
  export type HealthOfficialDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficial
     */
    select?: HealthOfficialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthOfficial
     */
    omit?: HealthOfficialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthOfficialInclude<ExtArgs> | null
  }


  /**
   * Model Volunteer
   */

  export type AggregateVolunteer = {
    _count: VolunteerCountAggregateOutputType | null
    _avg: VolunteerAvgAggregateOutputType | null
    _sum: VolunteerSumAggregateOutputType | null
    _min: VolunteerMinAggregateOutputType | null
    _max: VolunteerMaxAggregateOutputType | null
  }

  export type VolunteerAvgAggregateOutputType = {
    id: number | null
    age: number | null
    locationId: number | null
    activeAssignments: number | null
    tasksCompleted: number | null
    peopleHelped: number | null
  }

  export type VolunteerSumAggregateOutputType = {
    id: number | null
    age: number | null
    locationId: number | null
    activeAssignments: number | null
    tasksCompleted: number | null
    peopleHelped: number | null
  }

  export type VolunteerMinAggregateOutputType = {
    id: number | null
    cognitoId: string | null
    name: string | null
    email: string | null
    role: $Enums.Role | null
    phone: string | null
    age: number | null
    locationId: number | null
    activeAssignments: number | null
    tasksCompleted: number | null
    peopleHelped: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type VolunteerMaxAggregateOutputType = {
    id: number | null
    cognitoId: string | null
    name: string | null
    email: string | null
    role: $Enums.Role | null
    phone: string | null
    age: number | null
    locationId: number | null
    activeAssignments: number | null
    tasksCompleted: number | null
    peopleHelped: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type VolunteerCountAggregateOutputType = {
    id: number
    cognitoId: number
    name: number
    email: number
    role: number
    phone: number
    age: number
    locationId: number
    activeAssignments: number
    tasksCompleted: number
    peopleHelped: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type VolunteerAvgAggregateInputType = {
    id?: true
    age?: true
    locationId?: true
    activeAssignments?: true
    tasksCompleted?: true
    peopleHelped?: true
  }

  export type VolunteerSumAggregateInputType = {
    id?: true
    age?: true
    locationId?: true
    activeAssignments?: true
    tasksCompleted?: true
    peopleHelped?: true
  }

  export type VolunteerMinAggregateInputType = {
    id?: true
    cognitoId?: true
    name?: true
    email?: true
    role?: true
    phone?: true
    age?: true
    locationId?: true
    activeAssignments?: true
    tasksCompleted?: true
    peopleHelped?: true
    createdAt?: true
    updatedAt?: true
  }

  export type VolunteerMaxAggregateInputType = {
    id?: true
    cognitoId?: true
    name?: true
    email?: true
    role?: true
    phone?: true
    age?: true
    locationId?: true
    activeAssignments?: true
    tasksCompleted?: true
    peopleHelped?: true
    createdAt?: true
    updatedAt?: true
  }

  export type VolunteerCountAggregateInputType = {
    id?: true
    cognitoId?: true
    name?: true
    email?: true
    role?: true
    phone?: true
    age?: true
    locationId?: true
    activeAssignments?: true
    tasksCompleted?: true
    peopleHelped?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type VolunteerAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Volunteer to aggregate.
     */
    where?: VolunteerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Volunteers to fetch.
     */
    orderBy?: VolunteerOrderByWithRelationInput | VolunteerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VolunteerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Volunteers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Volunteers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Volunteers
    **/
    _count?: true | VolunteerCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VolunteerAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VolunteerSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VolunteerMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VolunteerMaxAggregateInputType
  }

  export type GetVolunteerAggregateType<T extends VolunteerAggregateArgs> = {
        [P in keyof T & keyof AggregateVolunteer]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVolunteer[P]>
      : GetScalarType<T[P], AggregateVolunteer[P]>
  }




  export type VolunteerGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VolunteerWhereInput
    orderBy?: VolunteerOrderByWithAggregationInput | VolunteerOrderByWithAggregationInput[]
    by: VolunteerScalarFieldEnum[] | VolunteerScalarFieldEnum
    having?: VolunteerScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VolunteerCountAggregateInputType | true
    _avg?: VolunteerAvgAggregateInputType
    _sum?: VolunteerSumAggregateInputType
    _min?: VolunteerMinAggregateInputType
    _max?: VolunteerMaxAggregateInputType
  }

  export type VolunteerGroupByOutputType = {
    id: number
    cognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    age: number | null
    locationId: number
    activeAssignments: number
    tasksCompleted: number
    peopleHelped: number
    createdAt: Date
    updatedAt: Date
    _count: VolunteerCountAggregateOutputType | null
    _avg: VolunteerAvgAggregateOutputType | null
    _sum: VolunteerSumAggregateOutputType | null
    _min: VolunteerMinAggregateOutputType | null
    _max: VolunteerMaxAggregateOutputType | null
  }

  type GetVolunteerGroupByPayload<T extends VolunteerGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VolunteerGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VolunteerGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VolunteerGroupByOutputType[P]>
            : GetScalarType<T[P], VolunteerGroupByOutputType[P]>
        }
      >
    >


  export type VolunteerSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    age?: boolean
    locationId?: boolean
    activeAssignments?: boolean
    tasksCompleted?: boolean
    peopleHelped?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
    tasks?: boolean | Volunteer$tasksArgs<ExtArgs>
    reports?: boolean | Volunteer$reportsArgs<ExtArgs>
    healthReportOthers?: boolean | Volunteer$healthReportOthersArgs<ExtArgs>
    waterQualityReports?: boolean | Volunteer$waterQualityReportsArgs<ExtArgs>
    _count?: boolean | VolunteerCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["volunteer"]>

  export type VolunteerSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    age?: boolean
    locationId?: boolean
    activeAssignments?: boolean
    tasksCompleted?: boolean
    peopleHelped?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["volunteer"]>

  export type VolunteerSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    age?: boolean
    locationId?: boolean
    activeAssignments?: boolean
    tasksCompleted?: boolean
    peopleHelped?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["volunteer"]>

  export type VolunteerSelectScalar = {
    id?: boolean
    cognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    age?: boolean
    locationId?: boolean
    activeAssignments?: boolean
    tasksCompleted?: boolean
    peopleHelped?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type VolunteerOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "cognitoId" | "name" | "email" | "role" | "phone" | "age" | "locationId" | "activeAssignments" | "tasksCompleted" | "peopleHelped" | "createdAt" | "updatedAt", ExtArgs["result"]["volunteer"]>
  export type VolunteerInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
    tasks?: boolean | Volunteer$tasksArgs<ExtArgs>
    reports?: boolean | Volunteer$reportsArgs<ExtArgs>
    healthReportOthers?: boolean | Volunteer$healthReportOthersArgs<ExtArgs>
    waterQualityReports?: boolean | Volunteer$waterQualityReportsArgs<ExtArgs>
    _count?: boolean | VolunteerCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type VolunteerIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }
  export type VolunteerIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }

  export type $VolunteerPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Volunteer"
    objects: {
      location: Prisma.$LocationPayload<ExtArgs>
      tasks: Prisma.$TaskPayload<ExtArgs>[]
      reports: Prisma.$HealthReportSelfPayload<ExtArgs>[]
      healthReportOthers: Prisma.$HealthReportOthersPayload<ExtArgs>[]
      waterQualityReports: Prisma.$WaterQualityReportPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      cognitoId: string
      name: string
      email: string
      role: $Enums.Role
      phone: string
      age: number | null
      locationId: number
      activeAssignments: number
      tasksCompleted: number
      peopleHelped: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["volunteer"]>
    composites: {}
  }

  type VolunteerGetPayload<S extends boolean | null | undefined | VolunteerDefaultArgs> = $Result.GetResult<Prisma.$VolunteerPayload, S>

  type VolunteerCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VolunteerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VolunteerCountAggregateInputType | true
    }

  export interface VolunteerDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Volunteer'], meta: { name: 'Volunteer' } }
    /**
     * Find zero or one Volunteer that matches the filter.
     * @param {VolunteerFindUniqueArgs} args - Arguments to find a Volunteer
     * @example
     * // Get one Volunteer
     * const volunteer = await prisma.volunteer.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VolunteerFindUniqueArgs>(args: SelectSubset<T, VolunteerFindUniqueArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Volunteer that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VolunteerFindUniqueOrThrowArgs} args - Arguments to find a Volunteer
     * @example
     * // Get one Volunteer
     * const volunteer = await prisma.volunteer.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VolunteerFindUniqueOrThrowArgs>(args: SelectSubset<T, VolunteerFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Volunteer that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerFindFirstArgs} args - Arguments to find a Volunteer
     * @example
     * // Get one Volunteer
     * const volunteer = await prisma.volunteer.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VolunteerFindFirstArgs>(args?: SelectSubset<T, VolunteerFindFirstArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Volunteer that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerFindFirstOrThrowArgs} args - Arguments to find a Volunteer
     * @example
     * // Get one Volunteer
     * const volunteer = await prisma.volunteer.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VolunteerFindFirstOrThrowArgs>(args?: SelectSubset<T, VolunteerFindFirstOrThrowArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Volunteers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Volunteers
     * const volunteers = await prisma.volunteer.findMany()
     * 
     * // Get first 10 Volunteers
     * const volunteers = await prisma.volunteer.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const volunteerWithIdOnly = await prisma.volunteer.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VolunteerFindManyArgs>(args?: SelectSubset<T, VolunteerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Volunteer.
     * @param {VolunteerCreateArgs} args - Arguments to create a Volunteer.
     * @example
     * // Create one Volunteer
     * const Volunteer = await prisma.volunteer.create({
     *   data: {
     *     // ... data to create a Volunteer
     *   }
     * })
     * 
     */
    create<T extends VolunteerCreateArgs>(args: SelectSubset<T, VolunteerCreateArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Volunteers.
     * @param {VolunteerCreateManyArgs} args - Arguments to create many Volunteers.
     * @example
     * // Create many Volunteers
     * const volunteer = await prisma.volunteer.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VolunteerCreateManyArgs>(args?: SelectSubset<T, VolunteerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Volunteers and returns the data saved in the database.
     * @param {VolunteerCreateManyAndReturnArgs} args - Arguments to create many Volunteers.
     * @example
     * // Create many Volunteers
     * const volunteer = await prisma.volunteer.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Volunteers and only return the `id`
     * const volunteerWithIdOnly = await prisma.volunteer.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VolunteerCreateManyAndReturnArgs>(args?: SelectSubset<T, VolunteerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Volunteer.
     * @param {VolunteerDeleteArgs} args - Arguments to delete one Volunteer.
     * @example
     * // Delete one Volunteer
     * const Volunteer = await prisma.volunteer.delete({
     *   where: {
     *     // ... filter to delete one Volunteer
     *   }
     * })
     * 
     */
    delete<T extends VolunteerDeleteArgs>(args: SelectSubset<T, VolunteerDeleteArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Volunteer.
     * @param {VolunteerUpdateArgs} args - Arguments to update one Volunteer.
     * @example
     * // Update one Volunteer
     * const volunteer = await prisma.volunteer.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VolunteerUpdateArgs>(args: SelectSubset<T, VolunteerUpdateArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Volunteers.
     * @param {VolunteerDeleteManyArgs} args - Arguments to filter Volunteers to delete.
     * @example
     * // Delete a few Volunteers
     * const { count } = await prisma.volunteer.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VolunteerDeleteManyArgs>(args?: SelectSubset<T, VolunteerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Volunteers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Volunteers
     * const volunteer = await prisma.volunteer.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VolunteerUpdateManyArgs>(args: SelectSubset<T, VolunteerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Volunteers and returns the data updated in the database.
     * @param {VolunteerUpdateManyAndReturnArgs} args - Arguments to update many Volunteers.
     * @example
     * // Update many Volunteers
     * const volunteer = await prisma.volunteer.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Volunteers and only return the `id`
     * const volunteerWithIdOnly = await prisma.volunteer.updateManyAndReturn({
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
    updateManyAndReturn<T extends VolunteerUpdateManyAndReturnArgs>(args: SelectSubset<T, VolunteerUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Volunteer.
     * @param {VolunteerUpsertArgs} args - Arguments to update or create a Volunteer.
     * @example
     * // Update or create a Volunteer
     * const volunteer = await prisma.volunteer.upsert({
     *   create: {
     *     // ... data to create a Volunteer
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Volunteer we want to update
     *   }
     * })
     */
    upsert<T extends VolunteerUpsertArgs>(args: SelectSubset<T, VolunteerUpsertArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Volunteers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerCountArgs} args - Arguments to filter Volunteers to count.
     * @example
     * // Count the number of Volunteers
     * const count = await prisma.volunteer.count({
     *   where: {
     *     // ... the filter for the Volunteers we want to count
     *   }
     * })
    **/
    count<T extends VolunteerCountArgs>(
      args?: Subset<T, VolunteerCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VolunteerCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Volunteer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends VolunteerAggregateArgs>(args: Subset<T, VolunteerAggregateArgs>): Prisma.PrismaPromise<GetVolunteerAggregateType<T>>

    /**
     * Group by Volunteer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerGroupByArgs} args - Group by arguments.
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
      T extends VolunteerGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VolunteerGroupByArgs['orderBy'] }
        : { orderBy?: VolunteerGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, VolunteerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVolunteerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Volunteer model
   */
  readonly fields: VolunteerFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Volunteer.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VolunteerClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    location<T extends LocationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, LocationDefaultArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    tasks<T extends Volunteer$tasksArgs<ExtArgs> = {}>(args?: Subset<T, Volunteer$tasksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    reports<T extends Volunteer$reportsArgs<ExtArgs> = {}>(args?: Subset<T, Volunteer$reportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthReportSelfPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    healthReportOthers<T extends Volunteer$healthReportOthersArgs<ExtArgs> = {}>(args?: Subset<T, Volunteer$healthReportOthersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthReportOthersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    waterQualityReports<T extends Volunteer$waterQualityReportsArgs<ExtArgs> = {}>(args?: Subset<T, Volunteer$waterQualityReportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Volunteer model
   */
  interface VolunteerFieldRefs {
    readonly id: FieldRef<"Volunteer", 'Int'>
    readonly cognitoId: FieldRef<"Volunteer", 'String'>
    readonly name: FieldRef<"Volunteer", 'String'>
    readonly email: FieldRef<"Volunteer", 'String'>
    readonly role: FieldRef<"Volunteer", 'Role'>
    readonly phone: FieldRef<"Volunteer", 'String'>
    readonly age: FieldRef<"Volunteer", 'Int'>
    readonly locationId: FieldRef<"Volunteer", 'Int'>
    readonly activeAssignments: FieldRef<"Volunteer", 'Int'>
    readonly tasksCompleted: FieldRef<"Volunteer", 'Int'>
    readonly peopleHelped: FieldRef<"Volunteer", 'Int'>
    readonly createdAt: FieldRef<"Volunteer", 'DateTime'>
    readonly updatedAt: FieldRef<"Volunteer", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Volunteer findUnique
   */
  export type VolunteerFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Volunteer
     */
    omit?: VolunteerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VolunteerInclude<ExtArgs> | null
    /**
     * Filter, which Volunteer to fetch.
     */
    where: VolunteerWhereUniqueInput
  }

  /**
   * Volunteer findUniqueOrThrow
   */
  export type VolunteerFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Volunteer
     */
    omit?: VolunteerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VolunteerInclude<ExtArgs> | null
    /**
     * Filter, which Volunteer to fetch.
     */
    where: VolunteerWhereUniqueInput
  }

  /**
   * Volunteer findFirst
   */
  export type VolunteerFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Volunteer
     */
    omit?: VolunteerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VolunteerInclude<ExtArgs> | null
    /**
     * Filter, which Volunteer to fetch.
     */
    where?: VolunteerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Volunteers to fetch.
     */
    orderBy?: VolunteerOrderByWithRelationInput | VolunteerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Volunteers.
     */
    cursor?: VolunteerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Volunteers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Volunteers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Volunteers.
     */
    distinct?: VolunteerScalarFieldEnum | VolunteerScalarFieldEnum[]
  }

  /**
   * Volunteer findFirstOrThrow
   */
  export type VolunteerFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Volunteer
     */
    omit?: VolunteerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VolunteerInclude<ExtArgs> | null
    /**
     * Filter, which Volunteer to fetch.
     */
    where?: VolunteerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Volunteers to fetch.
     */
    orderBy?: VolunteerOrderByWithRelationInput | VolunteerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Volunteers.
     */
    cursor?: VolunteerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Volunteers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Volunteers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Volunteers.
     */
    distinct?: VolunteerScalarFieldEnum | VolunteerScalarFieldEnum[]
  }

  /**
   * Volunteer findMany
   */
  export type VolunteerFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Volunteer
     */
    omit?: VolunteerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VolunteerInclude<ExtArgs> | null
    /**
     * Filter, which Volunteers to fetch.
     */
    where?: VolunteerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Volunteers to fetch.
     */
    orderBy?: VolunteerOrderByWithRelationInput | VolunteerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Volunteers.
     */
    cursor?: VolunteerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Volunteers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Volunteers.
     */
    skip?: number
    distinct?: VolunteerScalarFieldEnum | VolunteerScalarFieldEnum[]
  }

  /**
   * Volunteer create
   */
  export type VolunteerCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Volunteer
     */
    omit?: VolunteerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VolunteerInclude<ExtArgs> | null
    /**
     * The data needed to create a Volunteer.
     */
    data: XOR<VolunteerCreateInput, VolunteerUncheckedCreateInput>
  }

  /**
   * Volunteer createMany
   */
  export type VolunteerCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Volunteers.
     */
    data: VolunteerCreateManyInput | VolunteerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Volunteer createManyAndReturn
   */
  export type VolunteerCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Volunteer
     */
    omit?: VolunteerOmit<ExtArgs> | null
    /**
     * The data used to create many Volunteers.
     */
    data: VolunteerCreateManyInput | VolunteerCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VolunteerIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Volunteer update
   */
  export type VolunteerUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Volunteer
     */
    omit?: VolunteerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VolunteerInclude<ExtArgs> | null
    /**
     * The data needed to update a Volunteer.
     */
    data: XOR<VolunteerUpdateInput, VolunteerUncheckedUpdateInput>
    /**
     * Choose, which Volunteer to update.
     */
    where: VolunteerWhereUniqueInput
  }

  /**
   * Volunteer updateMany
   */
  export type VolunteerUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Volunteers.
     */
    data: XOR<VolunteerUpdateManyMutationInput, VolunteerUncheckedUpdateManyInput>
    /**
     * Filter which Volunteers to update
     */
    where?: VolunteerWhereInput
    /**
     * Limit how many Volunteers to update.
     */
    limit?: number
  }

  /**
   * Volunteer updateManyAndReturn
   */
  export type VolunteerUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Volunteer
     */
    omit?: VolunteerOmit<ExtArgs> | null
    /**
     * The data used to update Volunteers.
     */
    data: XOR<VolunteerUpdateManyMutationInput, VolunteerUncheckedUpdateManyInput>
    /**
     * Filter which Volunteers to update
     */
    where?: VolunteerWhereInput
    /**
     * Limit how many Volunteers to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VolunteerIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Volunteer upsert
   */
  export type VolunteerUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Volunteer
     */
    omit?: VolunteerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VolunteerInclude<ExtArgs> | null
    /**
     * The filter to search for the Volunteer to update in case it exists.
     */
    where: VolunteerWhereUniqueInput
    /**
     * In case the Volunteer found by the `where` argument doesn't exist, create a new Volunteer with this data.
     */
    create: XOR<VolunteerCreateInput, VolunteerUncheckedCreateInput>
    /**
     * In case the Volunteer was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VolunteerUpdateInput, VolunteerUncheckedUpdateInput>
  }

  /**
   * Volunteer delete
   */
  export type VolunteerDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Volunteer
     */
    omit?: VolunteerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VolunteerInclude<ExtArgs> | null
    /**
     * Filter which Volunteer to delete.
     */
    where: VolunteerWhereUniqueInput
  }

  /**
   * Volunteer deleteMany
   */
  export type VolunteerDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Volunteers to delete
     */
    where?: VolunteerWhereInput
    /**
     * Limit how many Volunteers to delete.
     */
    limit?: number
  }

  /**
   * Volunteer.tasks
   */
  export type Volunteer$tasksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    where?: TaskWhereInput
    orderBy?: TaskOrderByWithRelationInput | TaskOrderByWithRelationInput[]
    cursor?: TaskWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TaskScalarFieldEnum | TaskScalarFieldEnum[]
  }

  /**
   * Volunteer.reports
   */
  export type Volunteer$reportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportSelf
     */
    select?: HealthReportSelfSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportSelf
     */
    omit?: HealthReportSelfOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportSelfInclude<ExtArgs> | null
    where?: HealthReportSelfWhereInput
    orderBy?: HealthReportSelfOrderByWithRelationInput | HealthReportSelfOrderByWithRelationInput[]
    cursor?: HealthReportSelfWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HealthReportSelfScalarFieldEnum | HealthReportSelfScalarFieldEnum[]
  }

  /**
   * Volunteer.healthReportOthers
   */
  export type Volunteer$healthReportOthersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportOthers
     */
    select?: HealthReportOthersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportOthers
     */
    omit?: HealthReportOthersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportOthersInclude<ExtArgs> | null
    where?: HealthReportOthersWhereInput
    orderBy?: HealthReportOthersOrderByWithRelationInput | HealthReportOthersOrderByWithRelationInput[]
    cursor?: HealthReportOthersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HealthReportOthersScalarFieldEnum | HealthReportOthersScalarFieldEnum[]
  }

  /**
   * Volunteer.waterQualityReports
   */
  export type Volunteer$waterQualityReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
   * Volunteer without action
   */
  export type VolunteerDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Volunteer
     */
    omit?: VolunteerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VolunteerInclude<ExtArgs> | null
  }


  /**
   * Model CommunityUser
   */

  export type AggregateCommunityUser = {
    _count: CommunityUserCountAggregateOutputType | null
    _avg: CommunityUserAvgAggregateOutputType | null
    _sum: CommunityUserSumAggregateOutputType | null
    _min: CommunityUserMinAggregateOutputType | null
    _max: CommunityUserMaxAggregateOutputType | null
  }

  export type CommunityUserAvgAggregateOutputType = {
    id: number | null
    age: number | null
    locationId: number | null
  }

  export type CommunityUserSumAggregateOutputType = {
    id: number | null
    age: number | null
    locationId: number | null
  }

  export type CommunityUserMinAggregateOutputType = {
    id: number | null
    cognitoId: string | null
    name: string | null
    email: string | null
    role: $Enums.Role | null
    phone: string | null
    age: number | null
    locationId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CommunityUserMaxAggregateOutputType = {
    id: number | null
    cognitoId: string | null
    name: string | null
    email: string | null
    role: $Enums.Role | null
    phone: string | null
    age: number | null
    locationId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CommunityUserCountAggregateOutputType = {
    id: number
    cognitoId: number
    name: number
    email: number
    role: number
    phone: number
    age: number
    locationId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CommunityUserAvgAggregateInputType = {
    id?: true
    age?: true
    locationId?: true
  }

  export type CommunityUserSumAggregateInputType = {
    id?: true
    age?: true
    locationId?: true
  }

  export type CommunityUserMinAggregateInputType = {
    id?: true
    cognitoId?: true
    name?: true
    email?: true
    role?: true
    phone?: true
    age?: true
    locationId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CommunityUserMaxAggregateInputType = {
    id?: true
    cognitoId?: true
    name?: true
    email?: true
    role?: true
    phone?: true
    age?: true
    locationId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CommunityUserCountAggregateInputType = {
    id?: true
    cognitoId?: true
    name?: true
    email?: true
    role?: true
    phone?: true
    age?: true
    locationId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CommunityUserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CommunityUser to aggregate.
     */
    where?: CommunityUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommunityUsers to fetch.
     */
    orderBy?: CommunityUserOrderByWithRelationInput | CommunityUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CommunityUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommunityUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommunityUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CommunityUsers
    **/
    _count?: true | CommunityUserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CommunityUserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CommunityUserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CommunityUserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CommunityUserMaxAggregateInputType
  }

  export type GetCommunityUserAggregateType<T extends CommunityUserAggregateArgs> = {
        [P in keyof T & keyof AggregateCommunityUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCommunityUser[P]>
      : GetScalarType<T[P], AggregateCommunityUser[P]>
  }




  export type CommunityUserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommunityUserWhereInput
    orderBy?: CommunityUserOrderByWithAggregationInput | CommunityUserOrderByWithAggregationInput[]
    by: CommunityUserScalarFieldEnum[] | CommunityUserScalarFieldEnum
    having?: CommunityUserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CommunityUserCountAggregateInputType | true
    _avg?: CommunityUserAvgAggregateInputType
    _sum?: CommunityUserSumAggregateInputType
    _min?: CommunityUserMinAggregateInputType
    _max?: CommunityUserMaxAggregateInputType
  }

  export type CommunityUserGroupByOutputType = {
    id: number
    cognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    age: number | null
    locationId: number
    createdAt: Date
    updatedAt: Date
    _count: CommunityUserCountAggregateOutputType | null
    _avg: CommunityUserAvgAggregateOutputType | null
    _sum: CommunityUserSumAggregateOutputType | null
    _min: CommunityUserMinAggregateOutputType | null
    _max: CommunityUserMaxAggregateOutputType | null
  }

  type GetCommunityUserGroupByPayload<T extends CommunityUserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CommunityUserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CommunityUserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CommunityUserGroupByOutputType[P]>
            : GetScalarType<T[P], CommunityUserGroupByOutputType[P]>
        }
      >
    >


  export type CommunityUserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    age?: boolean
    locationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
    reports?: boolean | CommunityUser$reportsArgs<ExtArgs>
    waterQualityReports?: boolean | CommunityUser$waterQualityReportsArgs<ExtArgs>
    _count?: boolean | CommunityUserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["communityUser"]>

  export type CommunityUserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    age?: boolean
    locationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["communityUser"]>

  export type CommunityUserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    age?: boolean
    locationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["communityUser"]>

  export type CommunityUserSelectScalar = {
    id?: boolean
    cognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    age?: boolean
    locationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CommunityUserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "cognitoId" | "name" | "email" | "role" | "phone" | "age" | "locationId" | "createdAt" | "updatedAt", ExtArgs["result"]["communityUser"]>
  export type CommunityUserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
    reports?: boolean | CommunityUser$reportsArgs<ExtArgs>
    waterQualityReports?: boolean | CommunityUser$waterQualityReportsArgs<ExtArgs>
    _count?: boolean | CommunityUserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CommunityUserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }
  export type CommunityUserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }

  export type $CommunityUserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CommunityUser"
    objects: {
      location: Prisma.$LocationPayload<ExtArgs>
      reports: Prisma.$HealthReportSelfPayload<ExtArgs>[]
      waterQualityReports: Prisma.$WaterQualityReportPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      cognitoId: string
      name: string
      email: string
      role: $Enums.Role
      phone: string
      age: number | null
      locationId: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["communityUser"]>
    composites: {}
  }

  type CommunityUserGetPayload<S extends boolean | null | undefined | CommunityUserDefaultArgs> = $Result.GetResult<Prisma.$CommunityUserPayload, S>

  type CommunityUserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CommunityUserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CommunityUserCountAggregateInputType | true
    }

  export interface CommunityUserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CommunityUser'], meta: { name: 'CommunityUser' } }
    /**
     * Find zero or one CommunityUser that matches the filter.
     * @param {CommunityUserFindUniqueArgs} args - Arguments to find a CommunityUser
     * @example
     * // Get one CommunityUser
     * const communityUser = await prisma.communityUser.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CommunityUserFindUniqueArgs>(args: SelectSubset<T, CommunityUserFindUniqueArgs<ExtArgs>>): Prisma__CommunityUserClient<$Result.GetResult<Prisma.$CommunityUserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CommunityUser that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CommunityUserFindUniqueOrThrowArgs} args - Arguments to find a CommunityUser
     * @example
     * // Get one CommunityUser
     * const communityUser = await prisma.communityUser.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CommunityUserFindUniqueOrThrowArgs>(args: SelectSubset<T, CommunityUserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CommunityUserClient<$Result.GetResult<Prisma.$CommunityUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CommunityUser that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityUserFindFirstArgs} args - Arguments to find a CommunityUser
     * @example
     * // Get one CommunityUser
     * const communityUser = await prisma.communityUser.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CommunityUserFindFirstArgs>(args?: SelectSubset<T, CommunityUserFindFirstArgs<ExtArgs>>): Prisma__CommunityUserClient<$Result.GetResult<Prisma.$CommunityUserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CommunityUser that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityUserFindFirstOrThrowArgs} args - Arguments to find a CommunityUser
     * @example
     * // Get one CommunityUser
     * const communityUser = await prisma.communityUser.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CommunityUserFindFirstOrThrowArgs>(args?: SelectSubset<T, CommunityUserFindFirstOrThrowArgs<ExtArgs>>): Prisma__CommunityUserClient<$Result.GetResult<Prisma.$CommunityUserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CommunityUsers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityUserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CommunityUsers
     * const communityUsers = await prisma.communityUser.findMany()
     * 
     * // Get first 10 CommunityUsers
     * const communityUsers = await prisma.communityUser.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const communityUserWithIdOnly = await prisma.communityUser.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CommunityUserFindManyArgs>(args?: SelectSubset<T, CommunityUserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommunityUserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CommunityUser.
     * @param {CommunityUserCreateArgs} args - Arguments to create a CommunityUser.
     * @example
     * // Create one CommunityUser
     * const CommunityUser = await prisma.communityUser.create({
     *   data: {
     *     // ... data to create a CommunityUser
     *   }
     * })
     * 
     */
    create<T extends CommunityUserCreateArgs>(args: SelectSubset<T, CommunityUserCreateArgs<ExtArgs>>): Prisma__CommunityUserClient<$Result.GetResult<Prisma.$CommunityUserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CommunityUsers.
     * @param {CommunityUserCreateManyArgs} args - Arguments to create many CommunityUsers.
     * @example
     * // Create many CommunityUsers
     * const communityUser = await prisma.communityUser.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CommunityUserCreateManyArgs>(args?: SelectSubset<T, CommunityUserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CommunityUsers and returns the data saved in the database.
     * @param {CommunityUserCreateManyAndReturnArgs} args - Arguments to create many CommunityUsers.
     * @example
     * // Create many CommunityUsers
     * const communityUser = await prisma.communityUser.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CommunityUsers and only return the `id`
     * const communityUserWithIdOnly = await prisma.communityUser.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CommunityUserCreateManyAndReturnArgs>(args?: SelectSubset<T, CommunityUserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommunityUserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CommunityUser.
     * @param {CommunityUserDeleteArgs} args - Arguments to delete one CommunityUser.
     * @example
     * // Delete one CommunityUser
     * const CommunityUser = await prisma.communityUser.delete({
     *   where: {
     *     // ... filter to delete one CommunityUser
     *   }
     * })
     * 
     */
    delete<T extends CommunityUserDeleteArgs>(args: SelectSubset<T, CommunityUserDeleteArgs<ExtArgs>>): Prisma__CommunityUserClient<$Result.GetResult<Prisma.$CommunityUserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CommunityUser.
     * @param {CommunityUserUpdateArgs} args - Arguments to update one CommunityUser.
     * @example
     * // Update one CommunityUser
     * const communityUser = await prisma.communityUser.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CommunityUserUpdateArgs>(args: SelectSubset<T, CommunityUserUpdateArgs<ExtArgs>>): Prisma__CommunityUserClient<$Result.GetResult<Prisma.$CommunityUserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CommunityUsers.
     * @param {CommunityUserDeleteManyArgs} args - Arguments to filter CommunityUsers to delete.
     * @example
     * // Delete a few CommunityUsers
     * const { count } = await prisma.communityUser.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CommunityUserDeleteManyArgs>(args?: SelectSubset<T, CommunityUserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CommunityUsers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityUserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CommunityUsers
     * const communityUser = await prisma.communityUser.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CommunityUserUpdateManyArgs>(args: SelectSubset<T, CommunityUserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CommunityUsers and returns the data updated in the database.
     * @param {CommunityUserUpdateManyAndReturnArgs} args - Arguments to update many CommunityUsers.
     * @example
     * // Update many CommunityUsers
     * const communityUser = await prisma.communityUser.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CommunityUsers and only return the `id`
     * const communityUserWithIdOnly = await prisma.communityUser.updateManyAndReturn({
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
    updateManyAndReturn<T extends CommunityUserUpdateManyAndReturnArgs>(args: SelectSubset<T, CommunityUserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommunityUserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CommunityUser.
     * @param {CommunityUserUpsertArgs} args - Arguments to update or create a CommunityUser.
     * @example
     * // Update or create a CommunityUser
     * const communityUser = await prisma.communityUser.upsert({
     *   create: {
     *     // ... data to create a CommunityUser
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CommunityUser we want to update
     *   }
     * })
     */
    upsert<T extends CommunityUserUpsertArgs>(args: SelectSubset<T, CommunityUserUpsertArgs<ExtArgs>>): Prisma__CommunityUserClient<$Result.GetResult<Prisma.$CommunityUserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CommunityUsers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityUserCountArgs} args - Arguments to filter CommunityUsers to count.
     * @example
     * // Count the number of CommunityUsers
     * const count = await prisma.communityUser.count({
     *   where: {
     *     // ... the filter for the CommunityUsers we want to count
     *   }
     * })
    **/
    count<T extends CommunityUserCountArgs>(
      args?: Subset<T, CommunityUserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CommunityUserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CommunityUser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityUserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CommunityUserAggregateArgs>(args: Subset<T, CommunityUserAggregateArgs>): Prisma.PrismaPromise<GetCommunityUserAggregateType<T>>

    /**
     * Group by CommunityUser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityUserGroupByArgs} args - Group by arguments.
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
      T extends CommunityUserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CommunityUserGroupByArgs['orderBy'] }
        : { orderBy?: CommunityUserGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CommunityUserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCommunityUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CommunityUser model
   */
  readonly fields: CommunityUserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CommunityUser.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CommunityUserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    location<T extends LocationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, LocationDefaultArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    reports<T extends CommunityUser$reportsArgs<ExtArgs> = {}>(args?: Subset<T, CommunityUser$reportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthReportSelfPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    waterQualityReports<T extends CommunityUser$waterQualityReportsArgs<ExtArgs> = {}>(args?: Subset<T, CommunityUser$waterQualityReportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the CommunityUser model
   */
  interface CommunityUserFieldRefs {
    readonly id: FieldRef<"CommunityUser", 'Int'>
    readonly cognitoId: FieldRef<"CommunityUser", 'String'>
    readonly name: FieldRef<"CommunityUser", 'String'>
    readonly email: FieldRef<"CommunityUser", 'String'>
    readonly role: FieldRef<"CommunityUser", 'Role'>
    readonly phone: FieldRef<"CommunityUser", 'String'>
    readonly age: FieldRef<"CommunityUser", 'Int'>
    readonly locationId: FieldRef<"CommunityUser", 'Int'>
    readonly createdAt: FieldRef<"CommunityUser", 'DateTime'>
    readonly updatedAt: FieldRef<"CommunityUser", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CommunityUser findUnique
   */
  export type CommunityUserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityUser
     */
    select?: CommunityUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommunityUser
     */
    omit?: CommunityUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityUserInclude<ExtArgs> | null
    /**
     * Filter, which CommunityUser to fetch.
     */
    where: CommunityUserWhereUniqueInput
  }

  /**
   * CommunityUser findUniqueOrThrow
   */
  export type CommunityUserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityUser
     */
    select?: CommunityUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommunityUser
     */
    omit?: CommunityUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityUserInclude<ExtArgs> | null
    /**
     * Filter, which CommunityUser to fetch.
     */
    where: CommunityUserWhereUniqueInput
  }

  /**
   * CommunityUser findFirst
   */
  export type CommunityUserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityUser
     */
    select?: CommunityUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommunityUser
     */
    omit?: CommunityUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityUserInclude<ExtArgs> | null
    /**
     * Filter, which CommunityUser to fetch.
     */
    where?: CommunityUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommunityUsers to fetch.
     */
    orderBy?: CommunityUserOrderByWithRelationInput | CommunityUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CommunityUsers.
     */
    cursor?: CommunityUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommunityUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommunityUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CommunityUsers.
     */
    distinct?: CommunityUserScalarFieldEnum | CommunityUserScalarFieldEnum[]
  }

  /**
   * CommunityUser findFirstOrThrow
   */
  export type CommunityUserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityUser
     */
    select?: CommunityUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommunityUser
     */
    omit?: CommunityUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityUserInclude<ExtArgs> | null
    /**
     * Filter, which CommunityUser to fetch.
     */
    where?: CommunityUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommunityUsers to fetch.
     */
    orderBy?: CommunityUserOrderByWithRelationInput | CommunityUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CommunityUsers.
     */
    cursor?: CommunityUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommunityUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommunityUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CommunityUsers.
     */
    distinct?: CommunityUserScalarFieldEnum | CommunityUserScalarFieldEnum[]
  }

  /**
   * CommunityUser findMany
   */
  export type CommunityUserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityUser
     */
    select?: CommunityUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommunityUser
     */
    omit?: CommunityUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityUserInclude<ExtArgs> | null
    /**
     * Filter, which CommunityUsers to fetch.
     */
    where?: CommunityUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommunityUsers to fetch.
     */
    orderBy?: CommunityUserOrderByWithRelationInput | CommunityUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CommunityUsers.
     */
    cursor?: CommunityUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommunityUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommunityUsers.
     */
    skip?: number
    distinct?: CommunityUserScalarFieldEnum | CommunityUserScalarFieldEnum[]
  }

  /**
   * CommunityUser create
   */
  export type CommunityUserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityUser
     */
    select?: CommunityUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommunityUser
     */
    omit?: CommunityUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityUserInclude<ExtArgs> | null
    /**
     * The data needed to create a CommunityUser.
     */
    data: XOR<CommunityUserCreateInput, CommunityUserUncheckedCreateInput>
  }

  /**
   * CommunityUser createMany
   */
  export type CommunityUserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CommunityUsers.
     */
    data: CommunityUserCreateManyInput | CommunityUserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CommunityUser createManyAndReturn
   */
  export type CommunityUserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityUser
     */
    select?: CommunityUserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CommunityUser
     */
    omit?: CommunityUserOmit<ExtArgs> | null
    /**
     * The data used to create many CommunityUsers.
     */
    data: CommunityUserCreateManyInput | CommunityUserCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityUserIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CommunityUser update
   */
  export type CommunityUserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityUser
     */
    select?: CommunityUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommunityUser
     */
    omit?: CommunityUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityUserInclude<ExtArgs> | null
    /**
     * The data needed to update a CommunityUser.
     */
    data: XOR<CommunityUserUpdateInput, CommunityUserUncheckedUpdateInput>
    /**
     * Choose, which CommunityUser to update.
     */
    where: CommunityUserWhereUniqueInput
  }

  /**
   * CommunityUser updateMany
   */
  export type CommunityUserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CommunityUsers.
     */
    data: XOR<CommunityUserUpdateManyMutationInput, CommunityUserUncheckedUpdateManyInput>
    /**
     * Filter which CommunityUsers to update
     */
    where?: CommunityUserWhereInput
    /**
     * Limit how many CommunityUsers to update.
     */
    limit?: number
  }

  /**
   * CommunityUser updateManyAndReturn
   */
  export type CommunityUserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityUser
     */
    select?: CommunityUserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CommunityUser
     */
    omit?: CommunityUserOmit<ExtArgs> | null
    /**
     * The data used to update CommunityUsers.
     */
    data: XOR<CommunityUserUpdateManyMutationInput, CommunityUserUncheckedUpdateManyInput>
    /**
     * Filter which CommunityUsers to update
     */
    where?: CommunityUserWhereInput
    /**
     * Limit how many CommunityUsers to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityUserIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CommunityUser upsert
   */
  export type CommunityUserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityUser
     */
    select?: CommunityUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommunityUser
     */
    omit?: CommunityUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityUserInclude<ExtArgs> | null
    /**
     * The filter to search for the CommunityUser to update in case it exists.
     */
    where: CommunityUserWhereUniqueInput
    /**
     * In case the CommunityUser found by the `where` argument doesn't exist, create a new CommunityUser with this data.
     */
    create: XOR<CommunityUserCreateInput, CommunityUserUncheckedCreateInput>
    /**
     * In case the CommunityUser was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CommunityUserUpdateInput, CommunityUserUncheckedUpdateInput>
  }

  /**
   * CommunityUser delete
   */
  export type CommunityUserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityUser
     */
    select?: CommunityUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommunityUser
     */
    omit?: CommunityUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityUserInclude<ExtArgs> | null
    /**
     * Filter which CommunityUser to delete.
     */
    where: CommunityUserWhereUniqueInput
  }

  /**
   * CommunityUser deleteMany
   */
  export type CommunityUserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CommunityUsers to delete
     */
    where?: CommunityUserWhereInput
    /**
     * Limit how many CommunityUsers to delete.
     */
    limit?: number
  }

  /**
   * CommunityUser.reports
   */
  export type CommunityUser$reportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportSelf
     */
    select?: HealthReportSelfSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportSelf
     */
    omit?: HealthReportSelfOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportSelfInclude<ExtArgs> | null
    where?: HealthReportSelfWhereInput
    orderBy?: HealthReportSelfOrderByWithRelationInput | HealthReportSelfOrderByWithRelationInput[]
    cursor?: HealthReportSelfWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HealthReportSelfScalarFieldEnum | HealthReportSelfScalarFieldEnum[]
  }

  /**
   * CommunityUser.waterQualityReports
   */
  export type CommunityUser$waterQualityReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
   * CommunityUser without action
   */
  export type CommunityUserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityUser
     */
    select?: CommunityUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommunityUser
     */
    omit?: CommunityUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityUserInclude<ExtArgs> | null
  }


  /**
   * Model Admin
   */

  export type AggregateAdmin = {
    _count: AdminCountAggregateOutputType | null
    _avg: AdminAvgAggregateOutputType | null
    _sum: AdminSumAggregateOutputType | null
    _min: AdminMinAggregateOutputType | null
    _max: AdminMaxAggregateOutputType | null
  }

  export type AdminAvgAggregateOutputType = {
    id: number | null
    age: number | null
    locationId: number | null
  }

  export type AdminSumAggregateOutputType = {
    id: number | null
    age: number | null
    locationId: number | null
  }

  export type AdminMinAggregateOutputType = {
    id: number | null
    cognitoId: string | null
    name: string | null
    email: string | null
    role: $Enums.Role | null
    phone: string | null
    age: number | null
    locationId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AdminMaxAggregateOutputType = {
    id: number | null
    cognitoId: string | null
    name: string | null
    email: string | null
    role: $Enums.Role | null
    phone: string | null
    age: number | null
    locationId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AdminCountAggregateOutputType = {
    id: number
    cognitoId: number
    name: number
    email: number
    role: number
    phone: number
    age: number
    locationId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AdminAvgAggregateInputType = {
    id?: true
    age?: true
    locationId?: true
  }

  export type AdminSumAggregateInputType = {
    id?: true
    age?: true
    locationId?: true
  }

  export type AdminMinAggregateInputType = {
    id?: true
    cognitoId?: true
    name?: true
    email?: true
    role?: true
    phone?: true
    age?: true
    locationId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AdminMaxAggregateInputType = {
    id?: true
    cognitoId?: true
    name?: true
    email?: true
    role?: true
    phone?: true
    age?: true
    locationId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AdminCountAggregateInputType = {
    id?: true
    cognitoId?: true
    name?: true
    email?: true
    role?: true
    phone?: true
    age?: true
    locationId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AdminAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Admin to aggregate.
     */
    where?: AdminWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Admins to fetch.
     */
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AdminWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Admins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Admins.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Admins
    **/
    _count?: true | AdminCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AdminAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AdminSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AdminMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AdminMaxAggregateInputType
  }

  export type GetAdminAggregateType<T extends AdminAggregateArgs> = {
        [P in keyof T & keyof AggregateAdmin]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAdmin[P]>
      : GetScalarType<T[P], AggregateAdmin[P]>
  }




  export type AdminGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdminWhereInput
    orderBy?: AdminOrderByWithAggregationInput | AdminOrderByWithAggregationInput[]
    by: AdminScalarFieldEnum[] | AdminScalarFieldEnum
    having?: AdminScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AdminCountAggregateInputType | true
    _avg?: AdminAvgAggregateInputType
    _sum?: AdminSumAggregateInputType
    _min?: AdminMinAggregateInputType
    _max?: AdminMaxAggregateInputType
  }

  export type AdminGroupByOutputType = {
    id: number
    cognitoId: string
    name: string
    email: string
    role: $Enums.Role
    phone: string
    age: number | null
    locationId: number
    createdAt: Date
    updatedAt: Date
    _count: AdminCountAggregateOutputType | null
    _avg: AdminAvgAggregateOutputType | null
    _sum: AdminSumAggregateOutputType | null
    _min: AdminMinAggregateOutputType | null
    _max: AdminMaxAggregateOutputType | null
  }

  type GetAdminGroupByPayload<T extends AdminGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AdminGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AdminGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AdminGroupByOutputType[P]>
            : GetScalarType<T[P], AdminGroupByOutputType[P]>
        }
      >
    >


  export type AdminSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    age?: boolean
    locationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["admin"]>

  export type AdminSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    age?: boolean
    locationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["admin"]>

  export type AdminSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    age?: boolean
    locationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["admin"]>

  export type AdminSelectScalar = {
    id?: boolean
    cognitoId?: boolean
    name?: boolean
    email?: boolean
    role?: boolean
    phone?: boolean
    age?: boolean
    locationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AdminOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "cognitoId" | "name" | "email" | "role" | "phone" | "age" | "locationId" | "createdAt" | "updatedAt", ExtArgs["result"]["admin"]>
  export type AdminInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }
  export type AdminIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }
  export type AdminIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }

  export type $AdminPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Admin"
    objects: {
      location: Prisma.$LocationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      cognitoId: string
      name: string
      email: string
      role: $Enums.Role
      phone: string
      age: number | null
      locationId: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["admin"]>
    composites: {}
  }

  type AdminGetPayload<S extends boolean | null | undefined | AdminDefaultArgs> = $Result.GetResult<Prisma.$AdminPayload, S>

  type AdminCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AdminFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AdminCountAggregateInputType | true
    }

  export interface AdminDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Admin'], meta: { name: 'Admin' } }
    /**
     * Find zero or one Admin that matches the filter.
     * @param {AdminFindUniqueArgs} args - Arguments to find a Admin
     * @example
     * // Get one Admin
     * const admin = await prisma.admin.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdminFindUniqueArgs>(args: SelectSubset<T, AdminFindUniqueArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Admin that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AdminFindUniqueOrThrowArgs} args - Arguments to find a Admin
     * @example
     * // Get one Admin
     * const admin = await prisma.admin.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdminFindUniqueOrThrowArgs>(args: SelectSubset<T, AdminFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Admin that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminFindFirstArgs} args - Arguments to find a Admin
     * @example
     * // Get one Admin
     * const admin = await prisma.admin.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdminFindFirstArgs>(args?: SelectSubset<T, AdminFindFirstArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Admin that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminFindFirstOrThrowArgs} args - Arguments to find a Admin
     * @example
     * // Get one Admin
     * const admin = await prisma.admin.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdminFindFirstOrThrowArgs>(args?: SelectSubset<T, AdminFindFirstOrThrowArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Admins that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Admins
     * const admins = await prisma.admin.findMany()
     * 
     * // Get first 10 Admins
     * const admins = await prisma.admin.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const adminWithIdOnly = await prisma.admin.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AdminFindManyArgs>(args?: SelectSubset<T, AdminFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Admin.
     * @param {AdminCreateArgs} args - Arguments to create a Admin.
     * @example
     * // Create one Admin
     * const Admin = await prisma.admin.create({
     *   data: {
     *     // ... data to create a Admin
     *   }
     * })
     * 
     */
    create<T extends AdminCreateArgs>(args: SelectSubset<T, AdminCreateArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Admins.
     * @param {AdminCreateManyArgs} args - Arguments to create many Admins.
     * @example
     * // Create many Admins
     * const admin = await prisma.admin.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AdminCreateManyArgs>(args?: SelectSubset<T, AdminCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Admins and returns the data saved in the database.
     * @param {AdminCreateManyAndReturnArgs} args - Arguments to create many Admins.
     * @example
     * // Create many Admins
     * const admin = await prisma.admin.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Admins and only return the `id`
     * const adminWithIdOnly = await prisma.admin.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AdminCreateManyAndReturnArgs>(args?: SelectSubset<T, AdminCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Admin.
     * @param {AdminDeleteArgs} args - Arguments to delete one Admin.
     * @example
     * // Delete one Admin
     * const Admin = await prisma.admin.delete({
     *   where: {
     *     // ... filter to delete one Admin
     *   }
     * })
     * 
     */
    delete<T extends AdminDeleteArgs>(args: SelectSubset<T, AdminDeleteArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Admin.
     * @param {AdminUpdateArgs} args - Arguments to update one Admin.
     * @example
     * // Update one Admin
     * const admin = await prisma.admin.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AdminUpdateArgs>(args: SelectSubset<T, AdminUpdateArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Admins.
     * @param {AdminDeleteManyArgs} args - Arguments to filter Admins to delete.
     * @example
     * // Delete a few Admins
     * const { count } = await prisma.admin.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AdminDeleteManyArgs>(args?: SelectSubset<T, AdminDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Admins.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Admins
     * const admin = await prisma.admin.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AdminUpdateManyArgs>(args: SelectSubset<T, AdminUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Admins and returns the data updated in the database.
     * @param {AdminUpdateManyAndReturnArgs} args - Arguments to update many Admins.
     * @example
     * // Update many Admins
     * const admin = await prisma.admin.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Admins and only return the `id`
     * const adminWithIdOnly = await prisma.admin.updateManyAndReturn({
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
    updateManyAndReturn<T extends AdminUpdateManyAndReturnArgs>(args: SelectSubset<T, AdminUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Admin.
     * @param {AdminUpsertArgs} args - Arguments to update or create a Admin.
     * @example
     * // Update or create a Admin
     * const admin = await prisma.admin.upsert({
     *   create: {
     *     // ... data to create a Admin
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Admin we want to update
     *   }
     * })
     */
    upsert<T extends AdminUpsertArgs>(args: SelectSubset<T, AdminUpsertArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Admins.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminCountArgs} args - Arguments to filter Admins to count.
     * @example
     * // Count the number of Admins
     * const count = await prisma.admin.count({
     *   where: {
     *     // ... the filter for the Admins we want to count
     *   }
     * })
    **/
    count<T extends AdminCountArgs>(
      args?: Subset<T, AdminCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AdminCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Admin.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AdminAggregateArgs>(args: Subset<T, AdminAggregateArgs>): Prisma.PrismaPromise<GetAdminAggregateType<T>>

    /**
     * Group by Admin.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminGroupByArgs} args - Group by arguments.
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
      T extends AdminGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AdminGroupByArgs['orderBy'] }
        : { orderBy?: AdminGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AdminGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdminGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Admin model
   */
  readonly fields: AdminFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Admin.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AdminClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the Admin model
   */
  interface AdminFieldRefs {
    readonly id: FieldRef<"Admin", 'Int'>
    readonly cognitoId: FieldRef<"Admin", 'String'>
    readonly name: FieldRef<"Admin", 'String'>
    readonly email: FieldRef<"Admin", 'String'>
    readonly role: FieldRef<"Admin", 'Role'>
    readonly phone: FieldRef<"Admin", 'String'>
    readonly age: FieldRef<"Admin", 'Int'>
    readonly locationId: FieldRef<"Admin", 'Int'>
    readonly createdAt: FieldRef<"Admin", 'DateTime'>
    readonly updatedAt: FieldRef<"Admin", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Admin findUnique
   */
  export type AdminFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter, which Admin to fetch.
     */
    where: AdminWhereUniqueInput
  }

  /**
   * Admin findUniqueOrThrow
   */
  export type AdminFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter, which Admin to fetch.
     */
    where: AdminWhereUniqueInput
  }

  /**
   * Admin findFirst
   */
  export type AdminFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter, which Admin to fetch.
     */
    where?: AdminWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Admins to fetch.
     */
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Admins.
     */
    cursor?: AdminWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Admins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Admins.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Admins.
     */
    distinct?: AdminScalarFieldEnum | AdminScalarFieldEnum[]
  }

  /**
   * Admin findFirstOrThrow
   */
  export type AdminFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter, which Admin to fetch.
     */
    where?: AdminWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Admins to fetch.
     */
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Admins.
     */
    cursor?: AdminWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Admins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Admins.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Admins.
     */
    distinct?: AdminScalarFieldEnum | AdminScalarFieldEnum[]
  }

  /**
   * Admin findMany
   */
  export type AdminFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter, which Admins to fetch.
     */
    where?: AdminWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Admins to fetch.
     */
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Admins.
     */
    cursor?: AdminWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Admins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Admins.
     */
    skip?: number
    distinct?: AdminScalarFieldEnum | AdminScalarFieldEnum[]
  }

  /**
   * Admin create
   */
  export type AdminCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * The data needed to create a Admin.
     */
    data: XOR<AdminCreateInput, AdminUncheckedCreateInput>
  }

  /**
   * Admin createMany
   */
  export type AdminCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Admins.
     */
    data: AdminCreateManyInput | AdminCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Admin createManyAndReturn
   */
  export type AdminCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * The data used to create many Admins.
     */
    data: AdminCreateManyInput | AdminCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Admin update
   */
  export type AdminUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * The data needed to update a Admin.
     */
    data: XOR<AdminUpdateInput, AdminUncheckedUpdateInput>
    /**
     * Choose, which Admin to update.
     */
    where: AdminWhereUniqueInput
  }

  /**
   * Admin updateMany
   */
  export type AdminUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Admins.
     */
    data: XOR<AdminUpdateManyMutationInput, AdminUncheckedUpdateManyInput>
    /**
     * Filter which Admins to update
     */
    where?: AdminWhereInput
    /**
     * Limit how many Admins to update.
     */
    limit?: number
  }

  /**
   * Admin updateManyAndReturn
   */
  export type AdminUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * The data used to update Admins.
     */
    data: XOR<AdminUpdateManyMutationInput, AdminUncheckedUpdateManyInput>
    /**
     * Filter which Admins to update
     */
    where?: AdminWhereInput
    /**
     * Limit how many Admins to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Admin upsert
   */
  export type AdminUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * The filter to search for the Admin to update in case it exists.
     */
    where: AdminWhereUniqueInput
    /**
     * In case the Admin found by the `where` argument doesn't exist, create a new Admin with this data.
     */
    create: XOR<AdminCreateInput, AdminUncheckedCreateInput>
    /**
     * In case the Admin was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AdminUpdateInput, AdminUncheckedUpdateInput>
  }

  /**
   * Admin delete
   */
  export type AdminDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter which Admin to delete.
     */
    where: AdminWhereUniqueInput
  }

  /**
   * Admin deleteMany
   */
  export type AdminDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Admins to delete
     */
    where?: AdminWhereInput
    /**
     * Limit how many Admins to delete.
     */
    limit?: number
  }

  /**
   * Admin without action
   */
  export type AdminDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
  }


  /**
   * Model HealthReportSelf
   */

  export type AggregateHealthReportSelf = {
    _count: HealthReportSelfCountAggregateOutputType | null
    _avg: HealthReportSelfAvgAggregateOutputType | null
    _sum: HealthReportSelfSumAggregateOutputType | null
    _min: HealthReportSelfMinAggregateOutputType | null
    _max: HealthReportSelfMaxAggregateOutputType | null
  }

  export type HealthReportSelfAvgAggregateOutputType = {
    id: number | null
    severity: number | null
  }

  export type HealthReportSelfSumAggregateOutputType = {
    id: number | null
    severity: number | null
  }

  export type HealthReportSelfMinAggregateOutputType = {
    id: number | null
    communityUserId: string | null
    healthOfficialId: string | null
    volunteerId: string | null
    userType: $Enums.Role | null
    diseasePredicted: $Enums.Disease | null
    severity: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type HealthReportSelfMaxAggregateOutputType = {
    id: number | null
    communityUserId: string | null
    healthOfficialId: string | null
    volunteerId: string | null
    userType: $Enums.Role | null
    diseasePredicted: $Enums.Disease | null
    severity: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type HealthReportSelfCountAggregateOutputType = {
    id: number
    communityUserId: number
    healthOfficialId: number
    volunteerId: number
    userType: number
    symptoms: number
    diseasePredicted: number
    severity: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type HealthReportSelfAvgAggregateInputType = {
    id?: true
    severity?: true
  }

  export type HealthReportSelfSumAggregateInputType = {
    id?: true
    severity?: true
  }

  export type HealthReportSelfMinAggregateInputType = {
    id?: true
    communityUserId?: true
    healthOfficialId?: true
    volunteerId?: true
    userType?: true
    diseasePredicted?: true
    severity?: true
    createdAt?: true
    updatedAt?: true
  }

  export type HealthReportSelfMaxAggregateInputType = {
    id?: true
    communityUserId?: true
    healthOfficialId?: true
    volunteerId?: true
    userType?: true
    diseasePredicted?: true
    severity?: true
    createdAt?: true
    updatedAt?: true
  }

  export type HealthReportSelfCountAggregateInputType = {
    id?: true
    communityUserId?: true
    healthOfficialId?: true
    volunteerId?: true
    userType?: true
    symptoms?: true
    diseasePredicted?: true
    severity?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type HealthReportSelfAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthReportSelf to aggregate.
     */
    where?: HealthReportSelfWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthReportSelves to fetch.
     */
    orderBy?: HealthReportSelfOrderByWithRelationInput | HealthReportSelfOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: HealthReportSelfWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthReportSelves from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthReportSelves.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned HealthReportSelves
    **/
    _count?: true | HealthReportSelfCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: HealthReportSelfAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: HealthReportSelfSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: HealthReportSelfMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: HealthReportSelfMaxAggregateInputType
  }

  export type GetHealthReportSelfAggregateType<T extends HealthReportSelfAggregateArgs> = {
        [P in keyof T & keyof AggregateHealthReportSelf]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHealthReportSelf[P]>
      : GetScalarType<T[P], AggregateHealthReportSelf[P]>
  }




  export type HealthReportSelfGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthReportSelfWhereInput
    orderBy?: HealthReportSelfOrderByWithAggregationInput | HealthReportSelfOrderByWithAggregationInput[]
    by: HealthReportSelfScalarFieldEnum[] | HealthReportSelfScalarFieldEnum
    having?: HealthReportSelfScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: HealthReportSelfCountAggregateInputType | true
    _avg?: HealthReportSelfAvgAggregateInputType
    _sum?: HealthReportSelfSumAggregateInputType
    _min?: HealthReportSelfMinAggregateInputType
    _max?: HealthReportSelfMaxAggregateInputType
  }

  export type HealthReportSelfGroupByOutputType = {
    id: number
    communityUserId: string | null
    healthOfficialId: string | null
    volunteerId: string | null
    userType: $Enums.Role
    symptoms: string[]
    diseasePredicted: $Enums.Disease
    severity: number
    createdAt: Date
    updatedAt: Date
    _count: HealthReportSelfCountAggregateOutputType | null
    _avg: HealthReportSelfAvgAggregateOutputType | null
    _sum: HealthReportSelfSumAggregateOutputType | null
    _min: HealthReportSelfMinAggregateOutputType | null
    _max: HealthReportSelfMaxAggregateOutputType | null
  }

  type GetHealthReportSelfGroupByPayload<T extends HealthReportSelfGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<HealthReportSelfGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof HealthReportSelfGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], HealthReportSelfGroupByOutputType[P]>
            : GetScalarType<T[P], HealthReportSelfGroupByOutputType[P]>
        }
      >
    >


  export type HealthReportSelfSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    communityUserId?: boolean
    healthOfficialId?: boolean
    volunteerId?: boolean
    userType?: boolean
    symptoms?: boolean
    diseasePredicted?: boolean
    severity?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    healthOfficial?: boolean | HealthReportSelf$healthOfficialArgs<ExtArgs>
    volunteer?: boolean | HealthReportSelf$volunteerArgs<ExtArgs>
    communityUser?: boolean | HealthReportSelf$communityUserArgs<ExtArgs>
  }, ExtArgs["result"]["healthReportSelf"]>

  export type HealthReportSelfSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    communityUserId?: boolean
    healthOfficialId?: boolean
    volunteerId?: boolean
    userType?: boolean
    symptoms?: boolean
    diseasePredicted?: boolean
    severity?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    healthOfficial?: boolean | HealthReportSelf$healthOfficialArgs<ExtArgs>
    volunteer?: boolean | HealthReportSelf$volunteerArgs<ExtArgs>
    communityUser?: boolean | HealthReportSelf$communityUserArgs<ExtArgs>
  }, ExtArgs["result"]["healthReportSelf"]>

  export type HealthReportSelfSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    communityUserId?: boolean
    healthOfficialId?: boolean
    volunteerId?: boolean
    userType?: boolean
    symptoms?: boolean
    diseasePredicted?: boolean
    severity?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    healthOfficial?: boolean | HealthReportSelf$healthOfficialArgs<ExtArgs>
    volunteer?: boolean | HealthReportSelf$volunteerArgs<ExtArgs>
    communityUser?: boolean | HealthReportSelf$communityUserArgs<ExtArgs>
  }, ExtArgs["result"]["healthReportSelf"]>

  export type HealthReportSelfSelectScalar = {
    id?: boolean
    communityUserId?: boolean
    healthOfficialId?: boolean
    volunteerId?: boolean
    userType?: boolean
    symptoms?: boolean
    diseasePredicted?: boolean
    severity?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type HealthReportSelfOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "communityUserId" | "healthOfficialId" | "volunteerId" | "userType" | "symptoms" | "diseasePredicted" | "severity" | "createdAt" | "updatedAt", ExtArgs["result"]["healthReportSelf"]>
  export type HealthReportSelfInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    healthOfficial?: boolean | HealthReportSelf$healthOfficialArgs<ExtArgs>
    volunteer?: boolean | HealthReportSelf$volunteerArgs<ExtArgs>
    communityUser?: boolean | HealthReportSelf$communityUserArgs<ExtArgs>
  }
  export type HealthReportSelfIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    healthOfficial?: boolean | HealthReportSelf$healthOfficialArgs<ExtArgs>
    volunteer?: boolean | HealthReportSelf$volunteerArgs<ExtArgs>
    communityUser?: boolean | HealthReportSelf$communityUserArgs<ExtArgs>
  }
  export type HealthReportSelfIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    healthOfficial?: boolean | HealthReportSelf$healthOfficialArgs<ExtArgs>
    volunteer?: boolean | HealthReportSelf$volunteerArgs<ExtArgs>
    communityUser?: boolean | HealthReportSelf$communityUserArgs<ExtArgs>
  }

  export type $HealthReportSelfPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "HealthReportSelf"
    objects: {
      healthOfficial: Prisma.$HealthOfficialPayload<ExtArgs> | null
      volunteer: Prisma.$VolunteerPayload<ExtArgs> | null
      communityUser: Prisma.$CommunityUserPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      communityUserId: string | null
      healthOfficialId: string | null
      volunteerId: string | null
      userType: $Enums.Role
      symptoms: string[]
      diseasePredicted: $Enums.Disease
      severity: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["healthReportSelf"]>
    composites: {}
  }

  type HealthReportSelfGetPayload<S extends boolean | null | undefined | HealthReportSelfDefaultArgs> = $Result.GetResult<Prisma.$HealthReportSelfPayload, S>

  type HealthReportSelfCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<HealthReportSelfFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: HealthReportSelfCountAggregateInputType | true
    }

  export interface HealthReportSelfDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['HealthReportSelf'], meta: { name: 'HealthReportSelf' } }
    /**
     * Find zero or one HealthReportSelf that matches the filter.
     * @param {HealthReportSelfFindUniqueArgs} args - Arguments to find a HealthReportSelf
     * @example
     * // Get one HealthReportSelf
     * const healthReportSelf = await prisma.healthReportSelf.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends HealthReportSelfFindUniqueArgs>(args: SelectSubset<T, HealthReportSelfFindUniqueArgs<ExtArgs>>): Prisma__HealthReportSelfClient<$Result.GetResult<Prisma.$HealthReportSelfPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one HealthReportSelf that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {HealthReportSelfFindUniqueOrThrowArgs} args - Arguments to find a HealthReportSelf
     * @example
     * // Get one HealthReportSelf
     * const healthReportSelf = await prisma.healthReportSelf.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends HealthReportSelfFindUniqueOrThrowArgs>(args: SelectSubset<T, HealthReportSelfFindUniqueOrThrowArgs<ExtArgs>>): Prisma__HealthReportSelfClient<$Result.GetResult<Prisma.$HealthReportSelfPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first HealthReportSelf that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportSelfFindFirstArgs} args - Arguments to find a HealthReportSelf
     * @example
     * // Get one HealthReportSelf
     * const healthReportSelf = await prisma.healthReportSelf.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends HealthReportSelfFindFirstArgs>(args?: SelectSubset<T, HealthReportSelfFindFirstArgs<ExtArgs>>): Prisma__HealthReportSelfClient<$Result.GetResult<Prisma.$HealthReportSelfPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first HealthReportSelf that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportSelfFindFirstOrThrowArgs} args - Arguments to find a HealthReportSelf
     * @example
     * // Get one HealthReportSelf
     * const healthReportSelf = await prisma.healthReportSelf.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends HealthReportSelfFindFirstOrThrowArgs>(args?: SelectSubset<T, HealthReportSelfFindFirstOrThrowArgs<ExtArgs>>): Prisma__HealthReportSelfClient<$Result.GetResult<Prisma.$HealthReportSelfPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more HealthReportSelves that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportSelfFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all HealthReportSelves
     * const healthReportSelves = await prisma.healthReportSelf.findMany()
     * 
     * // Get first 10 HealthReportSelves
     * const healthReportSelves = await prisma.healthReportSelf.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const healthReportSelfWithIdOnly = await prisma.healthReportSelf.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends HealthReportSelfFindManyArgs>(args?: SelectSubset<T, HealthReportSelfFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthReportSelfPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a HealthReportSelf.
     * @param {HealthReportSelfCreateArgs} args - Arguments to create a HealthReportSelf.
     * @example
     * // Create one HealthReportSelf
     * const HealthReportSelf = await prisma.healthReportSelf.create({
     *   data: {
     *     // ... data to create a HealthReportSelf
     *   }
     * })
     * 
     */
    create<T extends HealthReportSelfCreateArgs>(args: SelectSubset<T, HealthReportSelfCreateArgs<ExtArgs>>): Prisma__HealthReportSelfClient<$Result.GetResult<Prisma.$HealthReportSelfPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many HealthReportSelves.
     * @param {HealthReportSelfCreateManyArgs} args - Arguments to create many HealthReportSelves.
     * @example
     * // Create many HealthReportSelves
     * const healthReportSelf = await prisma.healthReportSelf.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends HealthReportSelfCreateManyArgs>(args?: SelectSubset<T, HealthReportSelfCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many HealthReportSelves and returns the data saved in the database.
     * @param {HealthReportSelfCreateManyAndReturnArgs} args - Arguments to create many HealthReportSelves.
     * @example
     * // Create many HealthReportSelves
     * const healthReportSelf = await prisma.healthReportSelf.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many HealthReportSelves and only return the `id`
     * const healthReportSelfWithIdOnly = await prisma.healthReportSelf.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends HealthReportSelfCreateManyAndReturnArgs>(args?: SelectSubset<T, HealthReportSelfCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthReportSelfPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a HealthReportSelf.
     * @param {HealthReportSelfDeleteArgs} args - Arguments to delete one HealthReportSelf.
     * @example
     * // Delete one HealthReportSelf
     * const HealthReportSelf = await prisma.healthReportSelf.delete({
     *   where: {
     *     // ... filter to delete one HealthReportSelf
     *   }
     * })
     * 
     */
    delete<T extends HealthReportSelfDeleteArgs>(args: SelectSubset<T, HealthReportSelfDeleteArgs<ExtArgs>>): Prisma__HealthReportSelfClient<$Result.GetResult<Prisma.$HealthReportSelfPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one HealthReportSelf.
     * @param {HealthReportSelfUpdateArgs} args - Arguments to update one HealthReportSelf.
     * @example
     * // Update one HealthReportSelf
     * const healthReportSelf = await prisma.healthReportSelf.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends HealthReportSelfUpdateArgs>(args: SelectSubset<T, HealthReportSelfUpdateArgs<ExtArgs>>): Prisma__HealthReportSelfClient<$Result.GetResult<Prisma.$HealthReportSelfPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more HealthReportSelves.
     * @param {HealthReportSelfDeleteManyArgs} args - Arguments to filter HealthReportSelves to delete.
     * @example
     * // Delete a few HealthReportSelves
     * const { count } = await prisma.healthReportSelf.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends HealthReportSelfDeleteManyArgs>(args?: SelectSubset<T, HealthReportSelfDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HealthReportSelves.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportSelfUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many HealthReportSelves
     * const healthReportSelf = await prisma.healthReportSelf.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends HealthReportSelfUpdateManyArgs>(args: SelectSubset<T, HealthReportSelfUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HealthReportSelves and returns the data updated in the database.
     * @param {HealthReportSelfUpdateManyAndReturnArgs} args - Arguments to update many HealthReportSelves.
     * @example
     * // Update many HealthReportSelves
     * const healthReportSelf = await prisma.healthReportSelf.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more HealthReportSelves and only return the `id`
     * const healthReportSelfWithIdOnly = await prisma.healthReportSelf.updateManyAndReturn({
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
    updateManyAndReturn<T extends HealthReportSelfUpdateManyAndReturnArgs>(args: SelectSubset<T, HealthReportSelfUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthReportSelfPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one HealthReportSelf.
     * @param {HealthReportSelfUpsertArgs} args - Arguments to update or create a HealthReportSelf.
     * @example
     * // Update or create a HealthReportSelf
     * const healthReportSelf = await prisma.healthReportSelf.upsert({
     *   create: {
     *     // ... data to create a HealthReportSelf
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the HealthReportSelf we want to update
     *   }
     * })
     */
    upsert<T extends HealthReportSelfUpsertArgs>(args: SelectSubset<T, HealthReportSelfUpsertArgs<ExtArgs>>): Prisma__HealthReportSelfClient<$Result.GetResult<Prisma.$HealthReportSelfPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of HealthReportSelves.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportSelfCountArgs} args - Arguments to filter HealthReportSelves to count.
     * @example
     * // Count the number of HealthReportSelves
     * const count = await prisma.healthReportSelf.count({
     *   where: {
     *     // ... the filter for the HealthReportSelves we want to count
     *   }
     * })
    **/
    count<T extends HealthReportSelfCountArgs>(
      args?: Subset<T, HealthReportSelfCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], HealthReportSelfCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a HealthReportSelf.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportSelfAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends HealthReportSelfAggregateArgs>(args: Subset<T, HealthReportSelfAggregateArgs>): Prisma.PrismaPromise<GetHealthReportSelfAggregateType<T>>

    /**
     * Group by HealthReportSelf.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportSelfGroupByArgs} args - Group by arguments.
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
      T extends HealthReportSelfGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: HealthReportSelfGroupByArgs['orderBy'] }
        : { orderBy?: HealthReportSelfGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, HealthReportSelfGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHealthReportSelfGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the HealthReportSelf model
   */
  readonly fields: HealthReportSelfFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for HealthReportSelf.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__HealthReportSelfClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    healthOfficial<T extends HealthReportSelf$healthOfficialArgs<ExtArgs> = {}>(args?: Subset<T, HealthReportSelf$healthOfficialArgs<ExtArgs>>): Prisma__HealthOfficialClient<$Result.GetResult<Prisma.$HealthOfficialPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    volunteer<T extends HealthReportSelf$volunteerArgs<ExtArgs> = {}>(args?: Subset<T, HealthReportSelf$volunteerArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    communityUser<T extends HealthReportSelf$communityUserArgs<ExtArgs> = {}>(args?: Subset<T, HealthReportSelf$communityUserArgs<ExtArgs>>): Prisma__CommunityUserClient<$Result.GetResult<Prisma.$CommunityUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the HealthReportSelf model
   */
  interface HealthReportSelfFieldRefs {
    readonly id: FieldRef<"HealthReportSelf", 'Int'>
    readonly communityUserId: FieldRef<"HealthReportSelf", 'String'>
    readonly healthOfficialId: FieldRef<"HealthReportSelf", 'String'>
    readonly volunteerId: FieldRef<"HealthReportSelf", 'String'>
    readonly userType: FieldRef<"HealthReportSelf", 'Role'>
    readonly symptoms: FieldRef<"HealthReportSelf", 'String[]'>
    readonly diseasePredicted: FieldRef<"HealthReportSelf", 'Disease'>
    readonly severity: FieldRef<"HealthReportSelf", 'Float'>
    readonly createdAt: FieldRef<"HealthReportSelf", 'DateTime'>
    readonly updatedAt: FieldRef<"HealthReportSelf", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * HealthReportSelf findUnique
   */
  export type HealthReportSelfFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportSelf
     */
    select?: HealthReportSelfSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportSelf
     */
    omit?: HealthReportSelfOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportSelfInclude<ExtArgs> | null
    /**
     * Filter, which HealthReportSelf to fetch.
     */
    where: HealthReportSelfWhereUniqueInput
  }

  /**
   * HealthReportSelf findUniqueOrThrow
   */
  export type HealthReportSelfFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportSelf
     */
    select?: HealthReportSelfSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportSelf
     */
    omit?: HealthReportSelfOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportSelfInclude<ExtArgs> | null
    /**
     * Filter, which HealthReportSelf to fetch.
     */
    where: HealthReportSelfWhereUniqueInput
  }

  /**
   * HealthReportSelf findFirst
   */
  export type HealthReportSelfFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportSelf
     */
    select?: HealthReportSelfSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportSelf
     */
    omit?: HealthReportSelfOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportSelfInclude<ExtArgs> | null
    /**
     * Filter, which HealthReportSelf to fetch.
     */
    where?: HealthReportSelfWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthReportSelves to fetch.
     */
    orderBy?: HealthReportSelfOrderByWithRelationInput | HealthReportSelfOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthReportSelves.
     */
    cursor?: HealthReportSelfWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthReportSelves from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthReportSelves.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthReportSelves.
     */
    distinct?: HealthReportSelfScalarFieldEnum | HealthReportSelfScalarFieldEnum[]
  }

  /**
   * HealthReportSelf findFirstOrThrow
   */
  export type HealthReportSelfFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportSelf
     */
    select?: HealthReportSelfSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportSelf
     */
    omit?: HealthReportSelfOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportSelfInclude<ExtArgs> | null
    /**
     * Filter, which HealthReportSelf to fetch.
     */
    where?: HealthReportSelfWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthReportSelves to fetch.
     */
    orderBy?: HealthReportSelfOrderByWithRelationInput | HealthReportSelfOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthReportSelves.
     */
    cursor?: HealthReportSelfWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthReportSelves from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthReportSelves.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthReportSelves.
     */
    distinct?: HealthReportSelfScalarFieldEnum | HealthReportSelfScalarFieldEnum[]
  }

  /**
   * HealthReportSelf findMany
   */
  export type HealthReportSelfFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportSelf
     */
    select?: HealthReportSelfSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportSelf
     */
    omit?: HealthReportSelfOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportSelfInclude<ExtArgs> | null
    /**
     * Filter, which HealthReportSelves to fetch.
     */
    where?: HealthReportSelfWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthReportSelves to fetch.
     */
    orderBy?: HealthReportSelfOrderByWithRelationInput | HealthReportSelfOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing HealthReportSelves.
     */
    cursor?: HealthReportSelfWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthReportSelves from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthReportSelves.
     */
    skip?: number
    distinct?: HealthReportSelfScalarFieldEnum | HealthReportSelfScalarFieldEnum[]
  }

  /**
   * HealthReportSelf create
   */
  export type HealthReportSelfCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportSelf
     */
    select?: HealthReportSelfSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportSelf
     */
    omit?: HealthReportSelfOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportSelfInclude<ExtArgs> | null
    /**
     * The data needed to create a HealthReportSelf.
     */
    data: XOR<HealthReportSelfCreateInput, HealthReportSelfUncheckedCreateInput>
  }

  /**
   * HealthReportSelf createMany
   */
  export type HealthReportSelfCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many HealthReportSelves.
     */
    data: HealthReportSelfCreateManyInput | HealthReportSelfCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * HealthReportSelf createManyAndReturn
   */
  export type HealthReportSelfCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportSelf
     */
    select?: HealthReportSelfSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportSelf
     */
    omit?: HealthReportSelfOmit<ExtArgs> | null
    /**
     * The data used to create many HealthReportSelves.
     */
    data: HealthReportSelfCreateManyInput | HealthReportSelfCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportSelfIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * HealthReportSelf update
   */
  export type HealthReportSelfUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportSelf
     */
    select?: HealthReportSelfSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportSelf
     */
    omit?: HealthReportSelfOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportSelfInclude<ExtArgs> | null
    /**
     * The data needed to update a HealthReportSelf.
     */
    data: XOR<HealthReportSelfUpdateInput, HealthReportSelfUncheckedUpdateInput>
    /**
     * Choose, which HealthReportSelf to update.
     */
    where: HealthReportSelfWhereUniqueInput
  }

  /**
   * HealthReportSelf updateMany
   */
  export type HealthReportSelfUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update HealthReportSelves.
     */
    data: XOR<HealthReportSelfUpdateManyMutationInput, HealthReportSelfUncheckedUpdateManyInput>
    /**
     * Filter which HealthReportSelves to update
     */
    where?: HealthReportSelfWhereInput
    /**
     * Limit how many HealthReportSelves to update.
     */
    limit?: number
  }

  /**
   * HealthReportSelf updateManyAndReturn
   */
  export type HealthReportSelfUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportSelf
     */
    select?: HealthReportSelfSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportSelf
     */
    omit?: HealthReportSelfOmit<ExtArgs> | null
    /**
     * The data used to update HealthReportSelves.
     */
    data: XOR<HealthReportSelfUpdateManyMutationInput, HealthReportSelfUncheckedUpdateManyInput>
    /**
     * Filter which HealthReportSelves to update
     */
    where?: HealthReportSelfWhereInput
    /**
     * Limit how many HealthReportSelves to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportSelfIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * HealthReportSelf upsert
   */
  export type HealthReportSelfUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportSelf
     */
    select?: HealthReportSelfSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportSelf
     */
    omit?: HealthReportSelfOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportSelfInclude<ExtArgs> | null
    /**
     * The filter to search for the HealthReportSelf to update in case it exists.
     */
    where: HealthReportSelfWhereUniqueInput
    /**
     * In case the HealthReportSelf found by the `where` argument doesn't exist, create a new HealthReportSelf with this data.
     */
    create: XOR<HealthReportSelfCreateInput, HealthReportSelfUncheckedCreateInput>
    /**
     * In case the HealthReportSelf was found with the provided `where` argument, update it with this data.
     */
    update: XOR<HealthReportSelfUpdateInput, HealthReportSelfUncheckedUpdateInput>
  }

  /**
   * HealthReportSelf delete
   */
  export type HealthReportSelfDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportSelf
     */
    select?: HealthReportSelfSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportSelf
     */
    omit?: HealthReportSelfOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportSelfInclude<ExtArgs> | null
    /**
     * Filter which HealthReportSelf to delete.
     */
    where: HealthReportSelfWhereUniqueInput
  }

  /**
   * HealthReportSelf deleteMany
   */
  export type HealthReportSelfDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthReportSelves to delete
     */
    where?: HealthReportSelfWhereInput
    /**
     * Limit how many HealthReportSelves to delete.
     */
    limit?: number
  }

  /**
   * HealthReportSelf.healthOfficial
   */
  export type HealthReportSelf$healthOfficialArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficial
     */
    select?: HealthOfficialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthOfficial
     */
    omit?: HealthOfficialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthOfficialInclude<ExtArgs> | null
    where?: HealthOfficialWhereInput
  }

  /**
   * HealthReportSelf.volunteer
   */
  export type HealthReportSelf$volunteerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Volunteer
     */
    omit?: VolunteerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VolunteerInclude<ExtArgs> | null
    where?: VolunteerWhereInput
  }

  /**
   * HealthReportSelf.communityUser
   */
  export type HealthReportSelf$communityUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityUser
     */
    select?: CommunityUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommunityUser
     */
    omit?: CommunityUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityUserInclude<ExtArgs> | null
    where?: CommunityUserWhereInput
  }

  /**
   * HealthReportSelf without action
   */
  export type HealthReportSelfDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportSelf
     */
    select?: HealthReportSelfSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportSelf
     */
    omit?: HealthReportSelfOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportSelfInclude<ExtArgs> | null
  }


  /**
   * Model HealthReportOthers
   */

  export type AggregateHealthReportOthers = {
    _count: HealthReportOthersCountAggregateOutputType | null
    _avg: HealthReportOthersAvgAggregateOutputType | null
    _sum: HealthReportOthersSumAggregateOutputType | null
    _min: HealthReportOthersMinAggregateOutputType | null
    _max: HealthReportOthersMaxAggregateOutputType | null
  }

  export type HealthReportOthersAvgAggregateOutputType = {
    id: number | null
    patientAge: number | null
    patientLocationId: number | null
    severity: number | null
  }

  export type HealthReportOthersSumAggregateOutputType = {
    id: number | null
    patientAge: number | null
    patientLocationId: number | null
    severity: number | null
  }

  export type HealthReportOthersMinAggregateOutputType = {
    id: number | null
    reporterId: string | null
    patientName: string | null
    patientAge: number | null
    patientGender: $Enums.Gender | null
    patientPhone: string | null
    patientLocationId: number | null
    diseasePredicted: $Enums.Disease | null
    severity: number | null
    status: $Enums.ReportStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type HealthReportOthersMaxAggregateOutputType = {
    id: number | null
    reporterId: string | null
    patientName: string | null
    patientAge: number | null
    patientGender: $Enums.Gender | null
    patientPhone: string | null
    patientLocationId: number | null
    diseasePredicted: $Enums.Disease | null
    severity: number | null
    status: $Enums.ReportStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type HealthReportOthersCountAggregateOutputType = {
    id: number
    reporterId: number
    patientName: number
    patientAge: number
    patientGender: number
    patientPhone: number
    patientLocationId: number
    symptoms: number
    diseasePredicted: number
    severity: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type HealthReportOthersAvgAggregateInputType = {
    id?: true
    patientAge?: true
    patientLocationId?: true
    severity?: true
  }

  export type HealthReportOthersSumAggregateInputType = {
    id?: true
    patientAge?: true
    patientLocationId?: true
    severity?: true
  }

  export type HealthReportOthersMinAggregateInputType = {
    id?: true
    reporterId?: true
    patientName?: true
    patientAge?: true
    patientGender?: true
    patientPhone?: true
    patientLocationId?: true
    diseasePredicted?: true
    severity?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type HealthReportOthersMaxAggregateInputType = {
    id?: true
    reporterId?: true
    patientName?: true
    patientAge?: true
    patientGender?: true
    patientPhone?: true
    patientLocationId?: true
    diseasePredicted?: true
    severity?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type HealthReportOthersCountAggregateInputType = {
    id?: true
    reporterId?: true
    patientName?: true
    patientAge?: true
    patientGender?: true
    patientPhone?: true
    patientLocationId?: true
    symptoms?: true
    diseasePredicted?: true
    severity?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type HealthReportOthersAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthReportOthers to aggregate.
     */
    where?: HealthReportOthersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthReportOthers to fetch.
     */
    orderBy?: HealthReportOthersOrderByWithRelationInput | HealthReportOthersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: HealthReportOthersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthReportOthers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthReportOthers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned HealthReportOthers
    **/
    _count?: true | HealthReportOthersCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: HealthReportOthersAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: HealthReportOthersSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: HealthReportOthersMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: HealthReportOthersMaxAggregateInputType
  }

  export type GetHealthReportOthersAggregateType<T extends HealthReportOthersAggregateArgs> = {
        [P in keyof T & keyof AggregateHealthReportOthers]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHealthReportOthers[P]>
      : GetScalarType<T[P], AggregateHealthReportOthers[P]>
  }




  export type HealthReportOthersGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthReportOthersWhereInput
    orderBy?: HealthReportOthersOrderByWithAggregationInput | HealthReportOthersOrderByWithAggregationInput[]
    by: HealthReportOthersScalarFieldEnum[] | HealthReportOthersScalarFieldEnum
    having?: HealthReportOthersScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: HealthReportOthersCountAggregateInputType | true
    _avg?: HealthReportOthersAvgAggregateInputType
    _sum?: HealthReportOthersSumAggregateInputType
    _min?: HealthReportOthersMinAggregateInputType
    _max?: HealthReportOthersMaxAggregateInputType
  }

  export type HealthReportOthersGroupByOutputType = {
    id: number
    reporterId: string
    patientName: string
    patientAge: number
    patientGender: $Enums.Gender
    patientPhone: string
    patientLocationId: number
    symptoms: string[]
    diseasePredicted: $Enums.Disease
    severity: number
    status: $Enums.ReportStatus
    createdAt: Date
    updatedAt: Date
    _count: HealthReportOthersCountAggregateOutputType | null
    _avg: HealthReportOthersAvgAggregateOutputType | null
    _sum: HealthReportOthersSumAggregateOutputType | null
    _min: HealthReportOthersMinAggregateOutputType | null
    _max: HealthReportOthersMaxAggregateOutputType | null
  }

  type GetHealthReportOthersGroupByPayload<T extends HealthReportOthersGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<HealthReportOthersGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof HealthReportOthersGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], HealthReportOthersGroupByOutputType[P]>
            : GetScalarType<T[P], HealthReportOthersGroupByOutputType[P]>
        }
      >
    >


  export type HealthReportOthersSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reporterId?: boolean
    patientName?: boolean
    patientAge?: boolean
    patientGender?: boolean
    patientPhone?: boolean
    patientLocationId?: boolean
    symptoms?: boolean
    diseasePredicted?: boolean
    severity?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    reporter?: boolean | VolunteerDefaultArgs<ExtArgs>
    patientLocation?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["healthReportOthers"]>

  export type HealthReportOthersSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reporterId?: boolean
    patientName?: boolean
    patientAge?: boolean
    patientGender?: boolean
    patientPhone?: boolean
    patientLocationId?: boolean
    symptoms?: boolean
    diseasePredicted?: boolean
    severity?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    reporter?: boolean | VolunteerDefaultArgs<ExtArgs>
    patientLocation?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["healthReportOthers"]>

  export type HealthReportOthersSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reporterId?: boolean
    patientName?: boolean
    patientAge?: boolean
    patientGender?: boolean
    patientPhone?: boolean
    patientLocationId?: boolean
    symptoms?: boolean
    diseasePredicted?: boolean
    severity?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    reporter?: boolean | VolunteerDefaultArgs<ExtArgs>
    patientLocation?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["healthReportOthers"]>

  export type HealthReportOthersSelectScalar = {
    id?: boolean
    reporterId?: boolean
    patientName?: boolean
    patientAge?: boolean
    patientGender?: boolean
    patientPhone?: boolean
    patientLocationId?: boolean
    symptoms?: boolean
    diseasePredicted?: boolean
    severity?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type HealthReportOthersOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "reporterId" | "patientName" | "patientAge" | "patientGender" | "patientPhone" | "patientLocationId" | "symptoms" | "diseasePredicted" | "severity" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["healthReportOthers"]>
  export type HealthReportOthersInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    reporter?: boolean | VolunteerDefaultArgs<ExtArgs>
    patientLocation?: boolean | LocationDefaultArgs<ExtArgs>
  }
  export type HealthReportOthersIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    reporter?: boolean | VolunteerDefaultArgs<ExtArgs>
    patientLocation?: boolean | LocationDefaultArgs<ExtArgs>
  }
  export type HealthReportOthersIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    reporter?: boolean | VolunteerDefaultArgs<ExtArgs>
    patientLocation?: boolean | LocationDefaultArgs<ExtArgs>
  }

  export type $HealthReportOthersPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "HealthReportOthers"
    objects: {
      reporter: Prisma.$VolunteerPayload<ExtArgs>
      patientLocation: Prisma.$LocationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      reporterId: string
      patientName: string
      patientAge: number
      patientGender: $Enums.Gender
      patientPhone: string
      patientLocationId: number
      symptoms: string[]
      diseasePredicted: $Enums.Disease
      severity: number
      status: $Enums.ReportStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["healthReportOthers"]>
    composites: {}
  }

  type HealthReportOthersGetPayload<S extends boolean | null | undefined | HealthReportOthersDefaultArgs> = $Result.GetResult<Prisma.$HealthReportOthersPayload, S>

  type HealthReportOthersCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<HealthReportOthersFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: HealthReportOthersCountAggregateInputType | true
    }

  export interface HealthReportOthersDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['HealthReportOthers'], meta: { name: 'HealthReportOthers' } }
    /**
     * Find zero or one HealthReportOthers that matches the filter.
     * @param {HealthReportOthersFindUniqueArgs} args - Arguments to find a HealthReportOthers
     * @example
     * // Get one HealthReportOthers
     * const healthReportOthers = await prisma.healthReportOthers.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends HealthReportOthersFindUniqueArgs>(args: SelectSubset<T, HealthReportOthersFindUniqueArgs<ExtArgs>>): Prisma__HealthReportOthersClient<$Result.GetResult<Prisma.$HealthReportOthersPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one HealthReportOthers that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {HealthReportOthersFindUniqueOrThrowArgs} args - Arguments to find a HealthReportOthers
     * @example
     * // Get one HealthReportOthers
     * const healthReportOthers = await prisma.healthReportOthers.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends HealthReportOthersFindUniqueOrThrowArgs>(args: SelectSubset<T, HealthReportOthersFindUniqueOrThrowArgs<ExtArgs>>): Prisma__HealthReportOthersClient<$Result.GetResult<Prisma.$HealthReportOthersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first HealthReportOthers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportOthersFindFirstArgs} args - Arguments to find a HealthReportOthers
     * @example
     * // Get one HealthReportOthers
     * const healthReportOthers = await prisma.healthReportOthers.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends HealthReportOthersFindFirstArgs>(args?: SelectSubset<T, HealthReportOthersFindFirstArgs<ExtArgs>>): Prisma__HealthReportOthersClient<$Result.GetResult<Prisma.$HealthReportOthersPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first HealthReportOthers that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportOthersFindFirstOrThrowArgs} args - Arguments to find a HealthReportOthers
     * @example
     * // Get one HealthReportOthers
     * const healthReportOthers = await prisma.healthReportOthers.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends HealthReportOthersFindFirstOrThrowArgs>(args?: SelectSubset<T, HealthReportOthersFindFirstOrThrowArgs<ExtArgs>>): Prisma__HealthReportOthersClient<$Result.GetResult<Prisma.$HealthReportOthersPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more HealthReportOthers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportOthersFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all HealthReportOthers
     * const healthReportOthers = await prisma.healthReportOthers.findMany()
     * 
     * // Get first 10 HealthReportOthers
     * const healthReportOthers = await prisma.healthReportOthers.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const healthReportOthersWithIdOnly = await prisma.healthReportOthers.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends HealthReportOthersFindManyArgs>(args?: SelectSubset<T, HealthReportOthersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthReportOthersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a HealthReportOthers.
     * @param {HealthReportOthersCreateArgs} args - Arguments to create a HealthReportOthers.
     * @example
     * // Create one HealthReportOthers
     * const HealthReportOthers = await prisma.healthReportOthers.create({
     *   data: {
     *     // ... data to create a HealthReportOthers
     *   }
     * })
     * 
     */
    create<T extends HealthReportOthersCreateArgs>(args: SelectSubset<T, HealthReportOthersCreateArgs<ExtArgs>>): Prisma__HealthReportOthersClient<$Result.GetResult<Prisma.$HealthReportOthersPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many HealthReportOthers.
     * @param {HealthReportOthersCreateManyArgs} args - Arguments to create many HealthReportOthers.
     * @example
     * // Create many HealthReportOthers
     * const healthReportOthers = await prisma.healthReportOthers.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends HealthReportOthersCreateManyArgs>(args?: SelectSubset<T, HealthReportOthersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many HealthReportOthers and returns the data saved in the database.
     * @param {HealthReportOthersCreateManyAndReturnArgs} args - Arguments to create many HealthReportOthers.
     * @example
     * // Create many HealthReportOthers
     * const healthReportOthers = await prisma.healthReportOthers.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many HealthReportOthers and only return the `id`
     * const healthReportOthersWithIdOnly = await prisma.healthReportOthers.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends HealthReportOthersCreateManyAndReturnArgs>(args?: SelectSubset<T, HealthReportOthersCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthReportOthersPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a HealthReportOthers.
     * @param {HealthReportOthersDeleteArgs} args - Arguments to delete one HealthReportOthers.
     * @example
     * // Delete one HealthReportOthers
     * const HealthReportOthers = await prisma.healthReportOthers.delete({
     *   where: {
     *     // ... filter to delete one HealthReportOthers
     *   }
     * })
     * 
     */
    delete<T extends HealthReportOthersDeleteArgs>(args: SelectSubset<T, HealthReportOthersDeleteArgs<ExtArgs>>): Prisma__HealthReportOthersClient<$Result.GetResult<Prisma.$HealthReportOthersPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one HealthReportOthers.
     * @param {HealthReportOthersUpdateArgs} args - Arguments to update one HealthReportOthers.
     * @example
     * // Update one HealthReportOthers
     * const healthReportOthers = await prisma.healthReportOthers.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends HealthReportOthersUpdateArgs>(args: SelectSubset<T, HealthReportOthersUpdateArgs<ExtArgs>>): Prisma__HealthReportOthersClient<$Result.GetResult<Prisma.$HealthReportOthersPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more HealthReportOthers.
     * @param {HealthReportOthersDeleteManyArgs} args - Arguments to filter HealthReportOthers to delete.
     * @example
     * // Delete a few HealthReportOthers
     * const { count } = await prisma.healthReportOthers.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends HealthReportOthersDeleteManyArgs>(args?: SelectSubset<T, HealthReportOthersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HealthReportOthers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportOthersUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many HealthReportOthers
     * const healthReportOthers = await prisma.healthReportOthers.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends HealthReportOthersUpdateManyArgs>(args: SelectSubset<T, HealthReportOthersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HealthReportOthers and returns the data updated in the database.
     * @param {HealthReportOthersUpdateManyAndReturnArgs} args - Arguments to update many HealthReportOthers.
     * @example
     * // Update many HealthReportOthers
     * const healthReportOthers = await prisma.healthReportOthers.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more HealthReportOthers and only return the `id`
     * const healthReportOthersWithIdOnly = await prisma.healthReportOthers.updateManyAndReturn({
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
    updateManyAndReturn<T extends HealthReportOthersUpdateManyAndReturnArgs>(args: SelectSubset<T, HealthReportOthersUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthReportOthersPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one HealthReportOthers.
     * @param {HealthReportOthersUpsertArgs} args - Arguments to update or create a HealthReportOthers.
     * @example
     * // Update or create a HealthReportOthers
     * const healthReportOthers = await prisma.healthReportOthers.upsert({
     *   create: {
     *     // ... data to create a HealthReportOthers
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the HealthReportOthers we want to update
     *   }
     * })
     */
    upsert<T extends HealthReportOthersUpsertArgs>(args: SelectSubset<T, HealthReportOthersUpsertArgs<ExtArgs>>): Prisma__HealthReportOthersClient<$Result.GetResult<Prisma.$HealthReportOthersPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of HealthReportOthers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportOthersCountArgs} args - Arguments to filter HealthReportOthers to count.
     * @example
     * // Count the number of HealthReportOthers
     * const count = await prisma.healthReportOthers.count({
     *   where: {
     *     // ... the filter for the HealthReportOthers we want to count
     *   }
     * })
    **/
    count<T extends HealthReportOthersCountArgs>(
      args?: Subset<T, HealthReportOthersCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], HealthReportOthersCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a HealthReportOthers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportOthersAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends HealthReportOthersAggregateArgs>(args: Subset<T, HealthReportOthersAggregateArgs>): Prisma.PrismaPromise<GetHealthReportOthersAggregateType<T>>

    /**
     * Group by HealthReportOthers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthReportOthersGroupByArgs} args - Group by arguments.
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
      T extends HealthReportOthersGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: HealthReportOthersGroupByArgs['orderBy'] }
        : { orderBy?: HealthReportOthersGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, HealthReportOthersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHealthReportOthersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the HealthReportOthers model
   */
  readonly fields: HealthReportOthersFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for HealthReportOthers.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__HealthReportOthersClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    reporter<T extends VolunteerDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VolunteerDefaultArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    patientLocation<T extends LocationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, LocationDefaultArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the HealthReportOthers model
   */
  interface HealthReportOthersFieldRefs {
    readonly id: FieldRef<"HealthReportOthers", 'Int'>
    readonly reporterId: FieldRef<"HealthReportOthers", 'String'>
    readonly patientName: FieldRef<"HealthReportOthers", 'String'>
    readonly patientAge: FieldRef<"HealthReportOthers", 'Int'>
    readonly patientGender: FieldRef<"HealthReportOthers", 'Gender'>
    readonly patientPhone: FieldRef<"HealthReportOthers", 'String'>
    readonly patientLocationId: FieldRef<"HealthReportOthers", 'Int'>
    readonly symptoms: FieldRef<"HealthReportOthers", 'String[]'>
    readonly diseasePredicted: FieldRef<"HealthReportOthers", 'Disease'>
    readonly severity: FieldRef<"HealthReportOthers", 'Float'>
    readonly status: FieldRef<"HealthReportOthers", 'ReportStatus'>
    readonly createdAt: FieldRef<"HealthReportOthers", 'DateTime'>
    readonly updatedAt: FieldRef<"HealthReportOthers", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * HealthReportOthers findUnique
   */
  export type HealthReportOthersFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportOthers
     */
    select?: HealthReportOthersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportOthers
     */
    omit?: HealthReportOthersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportOthersInclude<ExtArgs> | null
    /**
     * Filter, which HealthReportOthers to fetch.
     */
    where: HealthReportOthersWhereUniqueInput
  }

  /**
   * HealthReportOthers findUniqueOrThrow
   */
  export type HealthReportOthersFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportOthers
     */
    select?: HealthReportOthersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportOthers
     */
    omit?: HealthReportOthersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportOthersInclude<ExtArgs> | null
    /**
     * Filter, which HealthReportOthers to fetch.
     */
    where: HealthReportOthersWhereUniqueInput
  }

  /**
   * HealthReportOthers findFirst
   */
  export type HealthReportOthersFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportOthers
     */
    select?: HealthReportOthersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportOthers
     */
    omit?: HealthReportOthersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportOthersInclude<ExtArgs> | null
    /**
     * Filter, which HealthReportOthers to fetch.
     */
    where?: HealthReportOthersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthReportOthers to fetch.
     */
    orderBy?: HealthReportOthersOrderByWithRelationInput | HealthReportOthersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthReportOthers.
     */
    cursor?: HealthReportOthersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthReportOthers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthReportOthers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthReportOthers.
     */
    distinct?: HealthReportOthersScalarFieldEnum | HealthReportOthersScalarFieldEnum[]
  }

  /**
   * HealthReportOthers findFirstOrThrow
   */
  export type HealthReportOthersFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportOthers
     */
    select?: HealthReportOthersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportOthers
     */
    omit?: HealthReportOthersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportOthersInclude<ExtArgs> | null
    /**
     * Filter, which HealthReportOthers to fetch.
     */
    where?: HealthReportOthersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthReportOthers to fetch.
     */
    orderBy?: HealthReportOthersOrderByWithRelationInput | HealthReportOthersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthReportOthers.
     */
    cursor?: HealthReportOthersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthReportOthers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthReportOthers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthReportOthers.
     */
    distinct?: HealthReportOthersScalarFieldEnum | HealthReportOthersScalarFieldEnum[]
  }

  /**
   * HealthReportOthers findMany
   */
  export type HealthReportOthersFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportOthers
     */
    select?: HealthReportOthersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportOthers
     */
    omit?: HealthReportOthersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportOthersInclude<ExtArgs> | null
    /**
     * Filter, which HealthReportOthers to fetch.
     */
    where?: HealthReportOthersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthReportOthers to fetch.
     */
    orderBy?: HealthReportOthersOrderByWithRelationInput | HealthReportOthersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing HealthReportOthers.
     */
    cursor?: HealthReportOthersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthReportOthers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthReportOthers.
     */
    skip?: number
    distinct?: HealthReportOthersScalarFieldEnum | HealthReportOthersScalarFieldEnum[]
  }

  /**
   * HealthReportOthers create
   */
  export type HealthReportOthersCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportOthers
     */
    select?: HealthReportOthersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportOthers
     */
    omit?: HealthReportOthersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportOthersInclude<ExtArgs> | null
    /**
     * The data needed to create a HealthReportOthers.
     */
    data: XOR<HealthReportOthersCreateInput, HealthReportOthersUncheckedCreateInput>
  }

  /**
   * HealthReportOthers createMany
   */
  export type HealthReportOthersCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many HealthReportOthers.
     */
    data: HealthReportOthersCreateManyInput | HealthReportOthersCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * HealthReportOthers createManyAndReturn
   */
  export type HealthReportOthersCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportOthers
     */
    select?: HealthReportOthersSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportOthers
     */
    omit?: HealthReportOthersOmit<ExtArgs> | null
    /**
     * The data used to create many HealthReportOthers.
     */
    data: HealthReportOthersCreateManyInput | HealthReportOthersCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportOthersIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * HealthReportOthers update
   */
  export type HealthReportOthersUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportOthers
     */
    select?: HealthReportOthersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportOthers
     */
    omit?: HealthReportOthersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportOthersInclude<ExtArgs> | null
    /**
     * The data needed to update a HealthReportOthers.
     */
    data: XOR<HealthReportOthersUpdateInput, HealthReportOthersUncheckedUpdateInput>
    /**
     * Choose, which HealthReportOthers to update.
     */
    where: HealthReportOthersWhereUniqueInput
  }

  /**
   * HealthReportOthers updateMany
   */
  export type HealthReportOthersUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update HealthReportOthers.
     */
    data: XOR<HealthReportOthersUpdateManyMutationInput, HealthReportOthersUncheckedUpdateManyInput>
    /**
     * Filter which HealthReportOthers to update
     */
    where?: HealthReportOthersWhereInput
    /**
     * Limit how many HealthReportOthers to update.
     */
    limit?: number
  }

  /**
   * HealthReportOthers updateManyAndReturn
   */
  export type HealthReportOthersUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportOthers
     */
    select?: HealthReportOthersSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportOthers
     */
    omit?: HealthReportOthersOmit<ExtArgs> | null
    /**
     * The data used to update HealthReportOthers.
     */
    data: XOR<HealthReportOthersUpdateManyMutationInput, HealthReportOthersUncheckedUpdateManyInput>
    /**
     * Filter which HealthReportOthers to update
     */
    where?: HealthReportOthersWhereInput
    /**
     * Limit how many HealthReportOthers to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportOthersIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * HealthReportOthers upsert
   */
  export type HealthReportOthersUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportOthers
     */
    select?: HealthReportOthersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportOthers
     */
    omit?: HealthReportOthersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportOthersInclude<ExtArgs> | null
    /**
     * The filter to search for the HealthReportOthers to update in case it exists.
     */
    where: HealthReportOthersWhereUniqueInput
    /**
     * In case the HealthReportOthers found by the `where` argument doesn't exist, create a new HealthReportOthers with this data.
     */
    create: XOR<HealthReportOthersCreateInput, HealthReportOthersUncheckedCreateInput>
    /**
     * In case the HealthReportOthers was found with the provided `where` argument, update it with this data.
     */
    update: XOR<HealthReportOthersUpdateInput, HealthReportOthersUncheckedUpdateInput>
  }

  /**
   * HealthReportOthers delete
   */
  export type HealthReportOthersDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportOthers
     */
    select?: HealthReportOthersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportOthers
     */
    omit?: HealthReportOthersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportOthersInclude<ExtArgs> | null
    /**
     * Filter which HealthReportOthers to delete.
     */
    where: HealthReportOthersWhereUniqueInput
  }

  /**
   * HealthReportOthers deleteMany
   */
  export type HealthReportOthersDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthReportOthers to delete
     */
    where?: HealthReportOthersWhereInput
    /**
     * Limit how many HealthReportOthers to delete.
     */
    limit?: number
  }

  /**
   * HealthReportOthers without action
   */
  export type HealthReportOthersDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportOthers
     */
    select?: HealthReportOthersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportOthers
     */
    omit?: HealthReportOthersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportOthersInclude<ExtArgs> | null
  }


  /**
   * Model Task
   */

  export type AggregateTask = {
    _count: TaskCountAggregateOutputType | null
    _avg: TaskAvgAggregateOutputType | null
    _sum: TaskSumAggregateOutputType | null
    _min: TaskMinAggregateOutputType | null
    _max: TaskMaxAggregateOutputType | null
  }

  export type TaskAvgAggregateOutputType = {
    id: number | null
    locationId: number | null
    volunteerRequired: number | null
  }

  export type TaskSumAggregateOutputType = {
    id: number | null
    locationId: number | null
    volunteerRequired: number | null
  }

  export type TaskMinAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    type: $Enums.TaskType | null
    priority: $Enums.TaskPriority | null
    dateCompleted: Date | null
    status: $Enums.TaskStatus | null
    locationId: number | null
    volunteerId: string | null
    healthOfficialId: string | null
    volunteerRequired: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TaskMaxAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    type: $Enums.TaskType | null
    priority: $Enums.TaskPriority | null
    dateCompleted: Date | null
    status: $Enums.TaskStatus | null
    locationId: number | null
    volunteerId: string | null
    healthOfficialId: string | null
    volunteerRequired: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TaskCountAggregateOutputType = {
    id: number
    name: number
    description: number
    type: number
    priority: number
    dateCompleted: number
    status: number
    locationId: number
    volunteerId: number
    healthOfficialId: number
    volunteerRequired: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TaskAvgAggregateInputType = {
    id?: true
    locationId?: true
    volunteerRequired?: true
  }

  export type TaskSumAggregateInputType = {
    id?: true
    locationId?: true
    volunteerRequired?: true
  }

  export type TaskMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    type?: true
    priority?: true
    dateCompleted?: true
    status?: true
    locationId?: true
    volunteerId?: true
    healthOfficialId?: true
    volunteerRequired?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TaskMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    type?: true
    priority?: true
    dateCompleted?: true
    status?: true
    locationId?: true
    volunteerId?: true
    healthOfficialId?: true
    volunteerRequired?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TaskCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    type?: true
    priority?: true
    dateCompleted?: true
    status?: true
    locationId?: true
    volunteerId?: true
    healthOfficialId?: true
    volunteerRequired?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TaskAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Task to aggregate.
     */
    where?: TaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tasks to fetch.
     */
    orderBy?: TaskOrderByWithRelationInput | TaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Tasks
    **/
    _count?: true | TaskCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TaskAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TaskSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TaskMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TaskMaxAggregateInputType
  }

  export type GetTaskAggregateType<T extends TaskAggregateArgs> = {
        [P in keyof T & keyof AggregateTask]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTask[P]>
      : GetScalarType<T[P], AggregateTask[P]>
  }




  export type TaskGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TaskWhereInput
    orderBy?: TaskOrderByWithAggregationInput | TaskOrderByWithAggregationInput[]
    by: TaskScalarFieldEnum[] | TaskScalarFieldEnum
    having?: TaskScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TaskCountAggregateInputType | true
    _avg?: TaskAvgAggregateInputType
    _sum?: TaskSumAggregateInputType
    _min?: TaskMinAggregateInputType
    _max?: TaskMaxAggregateInputType
  }

  export type TaskGroupByOutputType = {
    id: number
    name: string | null
    description: string | null
    type: $Enums.TaskType
    priority: $Enums.TaskPriority
    dateCompleted: Date | null
    status: $Enums.TaskStatus
    locationId: number
    volunteerId: string | null
    healthOfficialId: string
    volunteerRequired: number
    createdAt: Date
    updatedAt: Date
    _count: TaskCountAggregateOutputType | null
    _avg: TaskAvgAggregateOutputType | null
    _sum: TaskSumAggregateOutputType | null
    _min: TaskMinAggregateOutputType | null
    _max: TaskMaxAggregateOutputType | null
  }

  type GetTaskGroupByPayload<T extends TaskGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TaskGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TaskGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TaskGroupByOutputType[P]>
            : GetScalarType<T[P], TaskGroupByOutputType[P]>
        }
      >
    >


  export type TaskSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    type?: boolean
    priority?: boolean
    dateCompleted?: boolean
    status?: boolean
    locationId?: boolean
    volunteerId?: boolean
    healthOfficialId?: boolean
    volunteerRequired?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
    volunteer?: boolean | Task$volunteerArgs<ExtArgs>
    healthOfficial?: boolean | HealthOfficialDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["task"]>

  export type TaskSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    type?: boolean
    priority?: boolean
    dateCompleted?: boolean
    status?: boolean
    locationId?: boolean
    volunteerId?: boolean
    healthOfficialId?: boolean
    volunteerRequired?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
    volunteer?: boolean | Task$volunteerArgs<ExtArgs>
    healthOfficial?: boolean | HealthOfficialDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["task"]>

  export type TaskSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    type?: boolean
    priority?: boolean
    dateCompleted?: boolean
    status?: boolean
    locationId?: boolean
    volunteerId?: boolean
    healthOfficialId?: boolean
    volunteerRequired?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
    volunteer?: boolean | Task$volunteerArgs<ExtArgs>
    healthOfficial?: boolean | HealthOfficialDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["task"]>

  export type TaskSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    type?: boolean
    priority?: boolean
    dateCompleted?: boolean
    status?: boolean
    locationId?: boolean
    volunteerId?: boolean
    healthOfficialId?: boolean
    volunteerRequired?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TaskOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "type" | "priority" | "dateCompleted" | "status" | "locationId" | "volunteerId" | "healthOfficialId" | "volunteerRequired" | "createdAt" | "updatedAt", ExtArgs["result"]["task"]>
  export type TaskInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
    volunteer?: boolean | Task$volunteerArgs<ExtArgs>
    healthOfficial?: boolean | HealthOfficialDefaultArgs<ExtArgs>
  }
  export type TaskIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
    volunteer?: boolean | Task$volunteerArgs<ExtArgs>
    healthOfficial?: boolean | HealthOfficialDefaultArgs<ExtArgs>
  }
  export type TaskIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
    volunteer?: boolean | Task$volunteerArgs<ExtArgs>
    healthOfficial?: boolean | HealthOfficialDefaultArgs<ExtArgs>
  }

  export type $TaskPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Task"
    objects: {
      location: Prisma.$LocationPayload<ExtArgs>
      volunteer: Prisma.$VolunteerPayload<ExtArgs> | null
      healthOfficial: Prisma.$HealthOfficialPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string | null
      description: string | null
      type: $Enums.TaskType
      priority: $Enums.TaskPriority
      dateCompleted: Date | null
      status: $Enums.TaskStatus
      locationId: number
      volunteerId: string | null
      healthOfficialId: string
      volunteerRequired: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["task"]>
    composites: {}
  }

  type TaskGetPayload<S extends boolean | null | undefined | TaskDefaultArgs> = $Result.GetResult<Prisma.$TaskPayload, S>

  type TaskCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TaskFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TaskCountAggregateInputType | true
    }

  export interface TaskDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Task'], meta: { name: 'Task' } }
    /**
     * Find zero or one Task that matches the filter.
     * @param {TaskFindUniqueArgs} args - Arguments to find a Task
     * @example
     * // Get one Task
     * const task = await prisma.task.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TaskFindUniqueArgs>(args: SelectSubset<T, TaskFindUniqueArgs<ExtArgs>>): Prisma__TaskClient<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Task that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TaskFindUniqueOrThrowArgs} args - Arguments to find a Task
     * @example
     * // Get one Task
     * const task = await prisma.task.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TaskFindUniqueOrThrowArgs>(args: SelectSubset<T, TaskFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TaskClient<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Task that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskFindFirstArgs} args - Arguments to find a Task
     * @example
     * // Get one Task
     * const task = await prisma.task.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TaskFindFirstArgs>(args?: SelectSubset<T, TaskFindFirstArgs<ExtArgs>>): Prisma__TaskClient<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Task that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskFindFirstOrThrowArgs} args - Arguments to find a Task
     * @example
     * // Get one Task
     * const task = await prisma.task.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TaskFindFirstOrThrowArgs>(args?: SelectSubset<T, TaskFindFirstOrThrowArgs<ExtArgs>>): Prisma__TaskClient<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Tasks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tasks
     * const tasks = await prisma.task.findMany()
     * 
     * // Get first 10 Tasks
     * const tasks = await prisma.task.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const taskWithIdOnly = await prisma.task.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TaskFindManyArgs>(args?: SelectSubset<T, TaskFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Task.
     * @param {TaskCreateArgs} args - Arguments to create a Task.
     * @example
     * // Create one Task
     * const Task = await prisma.task.create({
     *   data: {
     *     // ... data to create a Task
     *   }
     * })
     * 
     */
    create<T extends TaskCreateArgs>(args: SelectSubset<T, TaskCreateArgs<ExtArgs>>): Prisma__TaskClient<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Tasks.
     * @param {TaskCreateManyArgs} args - Arguments to create many Tasks.
     * @example
     * // Create many Tasks
     * const task = await prisma.task.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TaskCreateManyArgs>(args?: SelectSubset<T, TaskCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Tasks and returns the data saved in the database.
     * @param {TaskCreateManyAndReturnArgs} args - Arguments to create many Tasks.
     * @example
     * // Create many Tasks
     * const task = await prisma.task.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Tasks and only return the `id`
     * const taskWithIdOnly = await prisma.task.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TaskCreateManyAndReturnArgs>(args?: SelectSubset<T, TaskCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Task.
     * @param {TaskDeleteArgs} args - Arguments to delete one Task.
     * @example
     * // Delete one Task
     * const Task = await prisma.task.delete({
     *   where: {
     *     // ... filter to delete one Task
     *   }
     * })
     * 
     */
    delete<T extends TaskDeleteArgs>(args: SelectSubset<T, TaskDeleteArgs<ExtArgs>>): Prisma__TaskClient<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Task.
     * @param {TaskUpdateArgs} args - Arguments to update one Task.
     * @example
     * // Update one Task
     * const task = await prisma.task.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TaskUpdateArgs>(args: SelectSubset<T, TaskUpdateArgs<ExtArgs>>): Prisma__TaskClient<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Tasks.
     * @param {TaskDeleteManyArgs} args - Arguments to filter Tasks to delete.
     * @example
     * // Delete a few Tasks
     * const { count } = await prisma.task.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TaskDeleteManyArgs>(args?: SelectSubset<T, TaskDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tasks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tasks
     * const task = await prisma.task.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TaskUpdateManyArgs>(args: SelectSubset<T, TaskUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tasks and returns the data updated in the database.
     * @param {TaskUpdateManyAndReturnArgs} args - Arguments to update many Tasks.
     * @example
     * // Update many Tasks
     * const task = await prisma.task.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Tasks and only return the `id`
     * const taskWithIdOnly = await prisma.task.updateManyAndReturn({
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
    updateManyAndReturn<T extends TaskUpdateManyAndReturnArgs>(args: SelectSubset<T, TaskUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Task.
     * @param {TaskUpsertArgs} args - Arguments to update or create a Task.
     * @example
     * // Update or create a Task
     * const task = await prisma.task.upsert({
     *   create: {
     *     // ... data to create a Task
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Task we want to update
     *   }
     * })
     */
    upsert<T extends TaskUpsertArgs>(args: SelectSubset<T, TaskUpsertArgs<ExtArgs>>): Prisma__TaskClient<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Tasks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskCountArgs} args - Arguments to filter Tasks to count.
     * @example
     * // Count the number of Tasks
     * const count = await prisma.task.count({
     *   where: {
     *     // ... the filter for the Tasks we want to count
     *   }
     * })
    **/
    count<T extends TaskCountArgs>(
      args?: Subset<T, TaskCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TaskCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Task.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TaskAggregateArgs>(args: Subset<T, TaskAggregateArgs>): Prisma.PrismaPromise<GetTaskAggregateType<T>>

    /**
     * Group by Task.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskGroupByArgs} args - Group by arguments.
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
      T extends TaskGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TaskGroupByArgs['orderBy'] }
        : { orderBy?: TaskGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TaskGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTaskGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Task model
   */
  readonly fields: TaskFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Task.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TaskClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    location<T extends LocationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, LocationDefaultArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    volunteer<T extends Task$volunteerArgs<ExtArgs> = {}>(args?: Subset<T, Task$volunteerArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    healthOfficial<T extends HealthOfficialDefaultArgs<ExtArgs> = {}>(args?: Subset<T, HealthOfficialDefaultArgs<ExtArgs>>): Prisma__HealthOfficialClient<$Result.GetResult<Prisma.$HealthOfficialPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Task model
   */
  interface TaskFieldRefs {
    readonly id: FieldRef<"Task", 'Int'>
    readonly name: FieldRef<"Task", 'String'>
    readonly description: FieldRef<"Task", 'String'>
    readonly type: FieldRef<"Task", 'TaskType'>
    readonly priority: FieldRef<"Task", 'TaskPriority'>
    readonly dateCompleted: FieldRef<"Task", 'DateTime'>
    readonly status: FieldRef<"Task", 'TaskStatus'>
    readonly locationId: FieldRef<"Task", 'Int'>
    readonly volunteerId: FieldRef<"Task", 'String'>
    readonly healthOfficialId: FieldRef<"Task", 'String'>
    readonly volunteerRequired: FieldRef<"Task", 'Int'>
    readonly createdAt: FieldRef<"Task", 'DateTime'>
    readonly updatedAt: FieldRef<"Task", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Task findUnique
   */
  export type TaskFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * Filter, which Task to fetch.
     */
    where: TaskWhereUniqueInput
  }

  /**
   * Task findUniqueOrThrow
   */
  export type TaskFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * Filter, which Task to fetch.
     */
    where: TaskWhereUniqueInput
  }

  /**
   * Task findFirst
   */
  export type TaskFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * Filter, which Task to fetch.
     */
    where?: TaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tasks to fetch.
     */
    orderBy?: TaskOrderByWithRelationInput | TaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tasks.
     */
    cursor?: TaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tasks.
     */
    distinct?: TaskScalarFieldEnum | TaskScalarFieldEnum[]
  }

  /**
   * Task findFirstOrThrow
   */
  export type TaskFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * Filter, which Task to fetch.
     */
    where?: TaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tasks to fetch.
     */
    orderBy?: TaskOrderByWithRelationInput | TaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tasks.
     */
    cursor?: TaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tasks.
     */
    distinct?: TaskScalarFieldEnum | TaskScalarFieldEnum[]
  }

  /**
   * Task findMany
   */
  export type TaskFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * Filter, which Tasks to fetch.
     */
    where?: TaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tasks to fetch.
     */
    orderBy?: TaskOrderByWithRelationInput | TaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Tasks.
     */
    cursor?: TaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tasks.
     */
    skip?: number
    distinct?: TaskScalarFieldEnum | TaskScalarFieldEnum[]
  }

  /**
   * Task create
   */
  export type TaskCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * The data needed to create a Task.
     */
    data: XOR<TaskCreateInput, TaskUncheckedCreateInput>
  }

  /**
   * Task createMany
   */
  export type TaskCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Tasks.
     */
    data: TaskCreateManyInput | TaskCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Task createManyAndReturn
   */
  export type TaskCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * The data used to create many Tasks.
     */
    data: TaskCreateManyInput | TaskCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Task update
   */
  export type TaskUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * The data needed to update a Task.
     */
    data: XOR<TaskUpdateInput, TaskUncheckedUpdateInput>
    /**
     * Choose, which Task to update.
     */
    where: TaskWhereUniqueInput
  }

  /**
   * Task updateMany
   */
  export type TaskUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Tasks.
     */
    data: XOR<TaskUpdateManyMutationInput, TaskUncheckedUpdateManyInput>
    /**
     * Filter which Tasks to update
     */
    where?: TaskWhereInput
    /**
     * Limit how many Tasks to update.
     */
    limit?: number
  }

  /**
   * Task updateManyAndReturn
   */
  export type TaskUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * The data used to update Tasks.
     */
    data: XOR<TaskUpdateManyMutationInput, TaskUncheckedUpdateManyInput>
    /**
     * Filter which Tasks to update
     */
    where?: TaskWhereInput
    /**
     * Limit how many Tasks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Task upsert
   */
  export type TaskUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * The filter to search for the Task to update in case it exists.
     */
    where: TaskWhereUniqueInput
    /**
     * In case the Task found by the `where` argument doesn't exist, create a new Task with this data.
     */
    create: XOR<TaskCreateInput, TaskUncheckedCreateInput>
    /**
     * In case the Task was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TaskUpdateInput, TaskUncheckedUpdateInput>
  }

  /**
   * Task delete
   */
  export type TaskDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    /**
     * Filter which Task to delete.
     */
    where: TaskWhereUniqueInput
  }

  /**
   * Task deleteMany
   */
  export type TaskDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Tasks to delete
     */
    where?: TaskWhereInput
    /**
     * Limit how many Tasks to delete.
     */
    limit?: number
  }

  /**
   * Task.volunteer
   */
  export type Task$volunteerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Volunteer
     */
    omit?: VolunteerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VolunteerInclude<ExtArgs> | null
    where?: VolunteerWhereInput
  }

  /**
   * Task without action
   */
  export type TaskDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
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
    postalCode: string | null
    clusterId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LocationMaxAggregateOutputType = {
    id: number | null
    address: string | null
    city: string | null
    state: string | null
    country: string | null
    postalCode: string | null
    clusterId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LocationCountAggregateOutputType = {
    id: number
    address: number
    city: number
    state: number
    country: number
    postalCode: number
    clusterId: number
    createdAt: number
    updatedAt: number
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
    postalCode?: true
    clusterId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LocationMaxAggregateInputType = {
    id?: true
    address?: true
    city?: true
    state?: true
    country?: true
    postalCode?: true
    clusterId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LocationCountAggregateInputType = {
    id?: true
    address?: true
    city?: true
    state?: true
    country?: true
    postalCode?: true
    clusterId?: true
    createdAt?: true
    updatedAt?: true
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
    postalCode: string
    clusterId: number | null
    createdAt: Date
    updatedAt: Date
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
    postalCode?: boolean
    clusterId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    WaterQualityReport?: boolean | Location$WaterQualityReportArgs<ExtArgs>
    cluster?: boolean | Location$clusterArgs<ExtArgs>
    healthOfficials?: boolean | Location$healthOfficialsArgs<ExtArgs>
    hospitalHealthOfficials?: boolean | Location$hospitalHealthOfficialsArgs<ExtArgs>
    volunteers?: boolean | Location$volunteersArgs<ExtArgs>
    communityUsers?: boolean | Location$communityUsersArgs<ExtArgs>
    admins?: boolean | Location$adminsArgs<ExtArgs>
    tasks?: boolean | Location$tasksArgs<ExtArgs>
    healthReportOthers?: boolean | Location$healthReportOthersArgs<ExtArgs>
    _count?: boolean | LocationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["location"]>


  export type LocationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    address?: boolean
    city?: boolean
    state?: boolean
    country?: boolean
    postalCode?: boolean
    clusterId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    cluster?: boolean | Location$clusterArgs<ExtArgs>
  }, ExtArgs["result"]["location"]>

  export type LocationSelectScalar = {
    id?: boolean
    address?: boolean
    city?: boolean
    state?: boolean
    country?: boolean
    postalCode?: boolean
    clusterId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type LocationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "address" | "city" | "state" | "country" | "postalCode" | "clusterId" | "createdAt" | "updatedAt", ExtArgs["result"]["location"]>
  export type LocationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    WaterQualityReport?: boolean | Location$WaterQualityReportArgs<ExtArgs>
    cluster?: boolean | Location$clusterArgs<ExtArgs>
    healthOfficials?: boolean | Location$healthOfficialsArgs<ExtArgs>
    hospitalHealthOfficials?: boolean | Location$hospitalHealthOfficialsArgs<ExtArgs>
    volunteers?: boolean | Location$volunteersArgs<ExtArgs>
    communityUsers?: boolean | Location$communityUsersArgs<ExtArgs>
    admins?: boolean | Location$adminsArgs<ExtArgs>
    tasks?: boolean | Location$tasksArgs<ExtArgs>
    healthReportOthers?: boolean | Location$healthReportOthersArgs<ExtArgs>
    _count?: boolean | LocationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type LocationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cluster?: boolean | Location$clusterArgs<ExtArgs>
  }

  export type $LocationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Location"
    objects: {
      WaterQualityReport: Prisma.$WaterQualityReportPayload<ExtArgs>[]
      cluster: Prisma.$LocationClusterPayload<ExtArgs> | null
      healthOfficials: Prisma.$HealthOfficialPayload<ExtArgs>[]
      hospitalHealthOfficials: Prisma.$HealthOfficialPayload<ExtArgs>[]
      volunteers: Prisma.$VolunteerPayload<ExtArgs>[]
      communityUsers: Prisma.$CommunityUserPayload<ExtArgs>[]
      admins: Prisma.$AdminPayload<ExtArgs>[]
      tasks: Prisma.$TaskPayload<ExtArgs>[]
      healthReportOthers: Prisma.$HealthReportOthersPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      address: string
      city: string
      state: string
      country: string
      postalCode: string
      clusterId: number | null
      createdAt: Date
      updatedAt: Date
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
    WaterQualityReport<T extends Location$WaterQualityReportArgs<ExtArgs> = {}>(args?: Subset<T, Location$WaterQualityReportArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterQualityReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    cluster<T extends Location$clusterArgs<ExtArgs> = {}>(args?: Subset<T, Location$clusterArgs<ExtArgs>>): Prisma__LocationClusterClient<$Result.GetResult<Prisma.$LocationClusterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    healthOfficials<T extends Location$healthOfficialsArgs<ExtArgs> = {}>(args?: Subset<T, Location$healthOfficialsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthOfficialPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    hospitalHealthOfficials<T extends Location$hospitalHealthOfficialsArgs<ExtArgs> = {}>(args?: Subset<T, Location$hospitalHealthOfficialsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthOfficialPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    volunteers<T extends Location$volunteersArgs<ExtArgs> = {}>(args?: Subset<T, Location$volunteersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    communityUsers<T extends Location$communityUsersArgs<ExtArgs> = {}>(args?: Subset<T, Location$communityUsersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommunityUserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    admins<T extends Location$adminsArgs<ExtArgs> = {}>(args?: Subset<T, Location$adminsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tasks<T extends Location$tasksArgs<ExtArgs> = {}>(args?: Subset<T, Location$tasksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    healthReportOthers<T extends Location$healthReportOthersArgs<ExtArgs> = {}>(args?: Subset<T, Location$healthReportOthersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthReportOthersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
    readonly postalCode: FieldRef<"Location", 'String'>
    readonly clusterId: FieldRef<"Location", 'Int'>
    readonly createdAt: FieldRef<"Location", 'DateTime'>
    readonly updatedAt: FieldRef<"Location", 'DateTime'>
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
   * Location.healthOfficials
   */
  export type Location$healthOfficialsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficial
     */
    select?: HealthOfficialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthOfficial
     */
    omit?: HealthOfficialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthOfficialInclude<ExtArgs> | null
    where?: HealthOfficialWhereInput
    orderBy?: HealthOfficialOrderByWithRelationInput | HealthOfficialOrderByWithRelationInput[]
    cursor?: HealthOfficialWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HealthOfficialScalarFieldEnum | HealthOfficialScalarFieldEnum[]
  }

  /**
   * Location.hospitalHealthOfficials
   */
  export type Location$hospitalHealthOfficialsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficial
     */
    select?: HealthOfficialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthOfficial
     */
    omit?: HealthOfficialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthOfficialInclude<ExtArgs> | null
    where?: HealthOfficialWhereInput
    orderBy?: HealthOfficialOrderByWithRelationInput | HealthOfficialOrderByWithRelationInput[]
    cursor?: HealthOfficialWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HealthOfficialScalarFieldEnum | HealthOfficialScalarFieldEnum[]
  }

  /**
   * Location.volunteers
   */
  export type Location$volunteersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Volunteer
     */
    omit?: VolunteerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VolunteerInclude<ExtArgs> | null
    where?: VolunteerWhereInput
    orderBy?: VolunteerOrderByWithRelationInput | VolunteerOrderByWithRelationInput[]
    cursor?: VolunteerWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VolunteerScalarFieldEnum | VolunteerScalarFieldEnum[]
  }

  /**
   * Location.communityUsers
   */
  export type Location$communityUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityUser
     */
    select?: CommunityUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommunityUser
     */
    omit?: CommunityUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityUserInclude<ExtArgs> | null
    where?: CommunityUserWhereInput
    orderBy?: CommunityUserOrderByWithRelationInput | CommunityUserOrderByWithRelationInput[]
    cursor?: CommunityUserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CommunityUserScalarFieldEnum | CommunityUserScalarFieldEnum[]
  }

  /**
   * Location.admins
   */
  export type Location$adminsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    where?: AdminWhereInput
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    cursor?: AdminWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AdminScalarFieldEnum | AdminScalarFieldEnum[]
  }

  /**
   * Location.tasks
   */
  export type Location$tasksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: TaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Task
     */
    omit?: TaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaskInclude<ExtArgs> | null
    where?: TaskWhereInput
    orderBy?: TaskOrderByWithRelationInput | TaskOrderByWithRelationInput[]
    cursor?: TaskWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TaskScalarFieldEnum | TaskScalarFieldEnum[]
  }

  /**
   * Location.healthReportOthers
   */
  export type Location$healthReportOthersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthReportOthers
     */
    select?: HealthReportOthersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthReportOthers
     */
    omit?: HealthReportOthersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthReportOthersInclude<ExtArgs> | null
    where?: HealthReportOthersWhereInput
    orderBy?: HealthReportOthersOrderByWithRelationInput | HealthReportOthersOrderByWithRelationInput[]
    cursor?: HealthReportOthersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HealthReportOthersScalarFieldEnum | HealthReportOthersScalarFieldEnum[]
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
    turbidity: number | null
    phLevel: number | null
    hardness: number | null
    tds: number | null
    chloramines: number | null
    suflates: number | null
    conductivity: number | null
    organicCarbon: number | null
    trihalomethanes: number | null
    qualityPredicted: number | null
    deviceId: number | null
    locationId: number | null
  }

  export type WaterQualityReportSumAggregateOutputType = {
    id: number | null
    turbidity: number | null
    phLevel: number | null
    hardness: number | null
    tds: number | null
    chloramines: number | null
    suflates: number | null
    conductivity: number | null
    organicCarbon: number | null
    trihalomethanes: number | null
    qualityPredicted: number | null
    deviceId: number | null
    locationId: number | null
  }

  export type WaterQualityReportMinAggregateOutputType = {
    id: number | null
    communityUserId: string | null
    healthOfficialId: string | null
    volunteerId: string | null
    userType: $Enums.Role | null
    turbidity: number | null
    phLevel: number | null
    hardness: number | null
    tds: number | null
    chloramines: number | null
    suflates: number | null
    conductivity: number | null
    organicCarbon: number | null
    trihalomethanes: number | null
    waterTaste: $Enums.WaterTaste | null
    waterLooks: $Enums.WaterLooks | null
    waterSource: $Enums.WaterSource | null
    qualityPredicted: number | null
    deviceId: number | null
    locationId: number | null
    status: $Enums.ReportStatus | null
    createdAt: Date | null
  }

  export type WaterQualityReportMaxAggregateOutputType = {
    id: number | null
    communityUserId: string | null
    healthOfficialId: string | null
    volunteerId: string | null
    userType: $Enums.Role | null
    turbidity: number | null
    phLevel: number | null
    hardness: number | null
    tds: number | null
    chloramines: number | null
    suflates: number | null
    conductivity: number | null
    organicCarbon: number | null
    trihalomethanes: number | null
    waterTaste: $Enums.WaterTaste | null
    waterLooks: $Enums.WaterLooks | null
    waterSource: $Enums.WaterSource | null
    qualityPredicted: number | null
    deviceId: number | null
    locationId: number | null
    status: $Enums.ReportStatus | null
    createdAt: Date | null
  }

  export type WaterQualityReportCountAggregateOutputType = {
    id: number
    communityUserId: number
    healthOfficialId: number
    volunteerId: number
    userType: number
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: number
    waterLooks: number
    waterSource: number
    qualityPredicted: number
    deviceId: number
    locationId: number
    status: number
    createdAt: number
    _all: number
  }


  export type WaterQualityReportAvgAggregateInputType = {
    id?: true
    turbidity?: true
    phLevel?: true
    hardness?: true
    tds?: true
    chloramines?: true
    suflates?: true
    conductivity?: true
    organicCarbon?: true
    trihalomethanes?: true
    qualityPredicted?: true
    deviceId?: true
    locationId?: true
  }

  export type WaterQualityReportSumAggregateInputType = {
    id?: true
    turbidity?: true
    phLevel?: true
    hardness?: true
    tds?: true
    chloramines?: true
    suflates?: true
    conductivity?: true
    organicCarbon?: true
    trihalomethanes?: true
    qualityPredicted?: true
    deviceId?: true
    locationId?: true
  }

  export type WaterQualityReportMinAggregateInputType = {
    id?: true
    communityUserId?: true
    healthOfficialId?: true
    volunteerId?: true
    userType?: true
    turbidity?: true
    phLevel?: true
    hardness?: true
    tds?: true
    chloramines?: true
    suflates?: true
    conductivity?: true
    organicCarbon?: true
    trihalomethanes?: true
    waterTaste?: true
    waterLooks?: true
    waterSource?: true
    qualityPredicted?: true
    deviceId?: true
    locationId?: true
    status?: true
    createdAt?: true
  }

  export type WaterQualityReportMaxAggregateInputType = {
    id?: true
    communityUserId?: true
    healthOfficialId?: true
    volunteerId?: true
    userType?: true
    turbidity?: true
    phLevel?: true
    hardness?: true
    tds?: true
    chloramines?: true
    suflates?: true
    conductivity?: true
    organicCarbon?: true
    trihalomethanes?: true
    waterTaste?: true
    waterLooks?: true
    waterSource?: true
    qualityPredicted?: true
    deviceId?: true
    locationId?: true
    status?: true
    createdAt?: true
  }

  export type WaterQualityReportCountAggregateInputType = {
    id?: true
    communityUserId?: true
    healthOfficialId?: true
    volunteerId?: true
    userType?: true
    turbidity?: true
    phLevel?: true
    hardness?: true
    tds?: true
    chloramines?: true
    suflates?: true
    conductivity?: true
    organicCarbon?: true
    trihalomethanes?: true
    waterTaste?: true
    waterLooks?: true
    waterSource?: true
    qualityPredicted?: true
    deviceId?: true
    locationId?: true
    status?: true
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
    communityUserId: string | null
    healthOfficialId: string | null
    volunteerId: string | null
    userType: $Enums.Role
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: $Enums.WaterTaste
    waterLooks: $Enums.WaterLooks
    waterSource: $Enums.WaterSource
    qualityPredicted: number
    deviceId: number
    locationId: number
    status: $Enums.ReportStatus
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
    communityUserId?: boolean
    healthOfficialId?: boolean
    volunteerId?: boolean
    userType?: boolean
    turbidity?: boolean
    phLevel?: boolean
    hardness?: boolean
    tds?: boolean
    chloramines?: boolean
    suflates?: boolean
    conductivity?: boolean
    organicCarbon?: boolean
    trihalomethanes?: boolean
    waterTaste?: boolean
    waterLooks?: boolean
    waterSource?: boolean
    qualityPredicted?: boolean
    deviceId?: boolean
    locationId?: boolean
    status?: boolean
    createdAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
    volunteer?: boolean | WaterQualityReport$volunteerArgs<ExtArgs>
    healthOfficial?: boolean | WaterQualityReport$healthOfficialArgs<ExtArgs>
    communityUser?: boolean | WaterQualityReport$communityUserArgs<ExtArgs>
  }, ExtArgs["result"]["waterQualityReport"]>

  export type WaterQualityReportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    communityUserId?: boolean
    healthOfficialId?: boolean
    volunteerId?: boolean
    userType?: boolean
    turbidity?: boolean
    phLevel?: boolean
    hardness?: boolean
    tds?: boolean
    chloramines?: boolean
    suflates?: boolean
    conductivity?: boolean
    organicCarbon?: boolean
    trihalomethanes?: boolean
    waterTaste?: boolean
    waterLooks?: boolean
    waterSource?: boolean
    qualityPredicted?: boolean
    deviceId?: boolean
    locationId?: boolean
    status?: boolean
    createdAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
    volunteer?: boolean | WaterQualityReport$volunteerArgs<ExtArgs>
    healthOfficial?: boolean | WaterQualityReport$healthOfficialArgs<ExtArgs>
    communityUser?: boolean | WaterQualityReport$communityUserArgs<ExtArgs>
  }, ExtArgs["result"]["waterQualityReport"]>

  export type WaterQualityReportSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    communityUserId?: boolean
    healthOfficialId?: boolean
    volunteerId?: boolean
    userType?: boolean
    turbidity?: boolean
    phLevel?: boolean
    hardness?: boolean
    tds?: boolean
    chloramines?: boolean
    suflates?: boolean
    conductivity?: boolean
    organicCarbon?: boolean
    trihalomethanes?: boolean
    waterTaste?: boolean
    waterLooks?: boolean
    waterSource?: boolean
    qualityPredicted?: boolean
    deviceId?: boolean
    locationId?: boolean
    status?: boolean
    createdAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
    volunteer?: boolean | WaterQualityReport$volunteerArgs<ExtArgs>
    healthOfficial?: boolean | WaterQualityReport$healthOfficialArgs<ExtArgs>
    communityUser?: boolean | WaterQualityReport$communityUserArgs<ExtArgs>
  }, ExtArgs["result"]["waterQualityReport"]>

  export type WaterQualityReportSelectScalar = {
    id?: boolean
    communityUserId?: boolean
    healthOfficialId?: boolean
    volunteerId?: boolean
    userType?: boolean
    turbidity?: boolean
    phLevel?: boolean
    hardness?: boolean
    tds?: boolean
    chloramines?: boolean
    suflates?: boolean
    conductivity?: boolean
    organicCarbon?: boolean
    trihalomethanes?: boolean
    waterTaste?: boolean
    waterLooks?: boolean
    waterSource?: boolean
    qualityPredicted?: boolean
    deviceId?: boolean
    locationId?: boolean
    status?: boolean
    createdAt?: boolean
  }

  export type WaterQualityReportOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "communityUserId" | "healthOfficialId" | "volunteerId" | "userType" | "turbidity" | "phLevel" | "hardness" | "tds" | "chloramines" | "suflates" | "conductivity" | "organicCarbon" | "trihalomethanes" | "waterTaste" | "waterLooks" | "waterSource" | "qualityPredicted" | "deviceId" | "locationId" | "status" | "createdAt", ExtArgs["result"]["waterQualityReport"]>
  export type WaterQualityReportInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
    volunteer?: boolean | WaterQualityReport$volunteerArgs<ExtArgs>
    healthOfficial?: boolean | WaterQualityReport$healthOfficialArgs<ExtArgs>
    communityUser?: boolean | WaterQualityReport$communityUserArgs<ExtArgs>
  }
  export type WaterQualityReportIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
    volunteer?: boolean | WaterQualityReport$volunteerArgs<ExtArgs>
    healthOfficial?: boolean | WaterQualityReport$healthOfficialArgs<ExtArgs>
    communityUser?: boolean | WaterQualityReport$communityUserArgs<ExtArgs>
  }
  export type WaterQualityReportIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
    volunteer?: boolean | WaterQualityReport$volunteerArgs<ExtArgs>
    healthOfficial?: boolean | WaterQualityReport$healthOfficialArgs<ExtArgs>
    communityUser?: boolean | WaterQualityReport$communityUserArgs<ExtArgs>
  }

  export type $WaterQualityReportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WaterQualityReport"
    objects: {
      location: Prisma.$LocationPayload<ExtArgs>
      volunteer: Prisma.$VolunteerPayload<ExtArgs> | null
      healthOfficial: Prisma.$HealthOfficialPayload<ExtArgs> | null
      communityUser: Prisma.$CommunityUserPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      communityUserId: string | null
      healthOfficialId: string | null
      volunteerId: string | null
      userType: $Enums.Role
      turbidity: number
      phLevel: number
      hardness: number
      tds: number
      chloramines: number
      suflates: number
      conductivity: number
      organicCarbon: number
      trihalomethanes: number
      waterTaste: $Enums.WaterTaste
      waterLooks: $Enums.WaterLooks
      waterSource: $Enums.WaterSource
      qualityPredicted: number
      deviceId: number
      locationId: number
      status: $Enums.ReportStatus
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
    location<T extends LocationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, LocationDefaultArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    volunteer<T extends WaterQualityReport$volunteerArgs<ExtArgs> = {}>(args?: Subset<T, WaterQualityReport$volunteerArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    healthOfficial<T extends WaterQualityReport$healthOfficialArgs<ExtArgs> = {}>(args?: Subset<T, WaterQualityReport$healthOfficialArgs<ExtArgs>>): Prisma__HealthOfficialClient<$Result.GetResult<Prisma.$HealthOfficialPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    communityUser<T extends WaterQualityReport$communityUserArgs<ExtArgs> = {}>(args?: Subset<T, WaterQualityReport$communityUserArgs<ExtArgs>>): Prisma__CommunityUserClient<$Result.GetResult<Prisma.$CommunityUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
    readonly communityUserId: FieldRef<"WaterQualityReport", 'String'>
    readonly healthOfficialId: FieldRef<"WaterQualityReport", 'String'>
    readonly volunteerId: FieldRef<"WaterQualityReport", 'String'>
    readonly userType: FieldRef<"WaterQualityReport", 'Role'>
    readonly turbidity: FieldRef<"WaterQualityReport", 'Float'>
    readonly phLevel: FieldRef<"WaterQualityReport", 'Float'>
    readonly hardness: FieldRef<"WaterQualityReport", 'Float'>
    readonly tds: FieldRef<"WaterQualityReport", 'Float'>
    readonly chloramines: FieldRef<"WaterQualityReport", 'Float'>
    readonly suflates: FieldRef<"WaterQualityReport", 'Float'>
    readonly conductivity: FieldRef<"WaterQualityReport", 'Float'>
    readonly organicCarbon: FieldRef<"WaterQualityReport", 'Float'>
    readonly trihalomethanes: FieldRef<"WaterQualityReport", 'Float'>
    readonly waterTaste: FieldRef<"WaterQualityReport", 'WaterTaste'>
    readonly waterLooks: FieldRef<"WaterQualityReport", 'WaterLooks'>
    readonly waterSource: FieldRef<"WaterQualityReport", 'WaterSource'>
    readonly qualityPredicted: FieldRef<"WaterQualityReport", 'Float'>
    readonly deviceId: FieldRef<"WaterQualityReport", 'Int'>
    readonly locationId: FieldRef<"WaterQualityReport", 'Int'>
    readonly status: FieldRef<"WaterQualityReport", 'ReportStatus'>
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
   * WaterQualityReport.volunteer
   */
  export type WaterQualityReport$volunteerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Volunteer
     */
    omit?: VolunteerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VolunteerInclude<ExtArgs> | null
    where?: VolunteerWhereInput
  }

  /**
   * WaterQualityReport.healthOfficial
   */
  export type WaterQualityReport$healthOfficialArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthOfficial
     */
    select?: HealthOfficialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthOfficial
     */
    omit?: HealthOfficialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthOfficialInclude<ExtArgs> | null
    where?: HealthOfficialWhereInput
  }

  /**
   * WaterQualityReport.communityUser
   */
  export type WaterQualityReport$communityUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityUser
     */
    select?: CommunityUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommunityUser
     */
    omit?: CommunityUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityUserInclude<ExtArgs> | null
    where?: CommunityUserWhereInput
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
    updatedAt: Date | null
  }

  export type LocationClusterMaxAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LocationClusterCountAggregateOutputType = {
    id: number
    name: number
    description: number
    createdAt: number
    updatedAt: number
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
    updatedAt?: true
  }

  export type LocationClusterMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LocationClusterCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    createdAt?: true
    updatedAt?: true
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
    updatedAt: Date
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
    updatedAt?: boolean
    locations?: boolean | LocationCluster$locationsArgs<ExtArgs>
    alerts?: boolean | LocationCluster$alertsArgs<ExtArgs>
    _count?: boolean | LocationClusterCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["locationCluster"]>

  export type LocationClusterSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["locationCluster"]>

  export type LocationClusterSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["locationCluster"]>

  export type LocationClusterSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type LocationClusterOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "createdAt" | "updatedAt", ExtArgs["result"]["locationCluster"]>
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
      updatedAt: Date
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
    readonly updatedAt: FieldRef<"LocationCluster", 'DateTime'>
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
    description: string | null
    disease: $Enums.Disease | null
    severity: $Enums.Severity | null
    clusterId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AlertMaxAggregateOutputType = {
    id: number | null
    message: string | null
    description: string | null
    disease: $Enums.Disease | null
    severity: $Enums.Severity | null
    clusterId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AlertCountAggregateOutputType = {
    id: number
    message: number
    description: number
    disease: number
    severity: number
    clusterId: number
    createdAt: number
    updatedAt: number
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
    description?: true
    disease?: true
    severity?: true
    clusterId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AlertMaxAggregateInputType = {
    id?: true
    message?: true
    description?: true
    disease?: true
    severity?: true
    clusterId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AlertCountAggregateInputType = {
    id?: true
    message?: true
    description?: true
    disease?: true
    severity?: true
    clusterId?: true
    createdAt?: true
    updatedAt?: true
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
    description: string
    disease: $Enums.Disease
    severity: $Enums.Severity
    clusterId: number
    createdAt: Date
    updatedAt: Date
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
    description?: boolean
    disease?: boolean
    severity?: boolean
    clusterId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    cluster?: boolean | LocationClusterDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["alert"]>

  export type AlertSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    message?: boolean
    description?: boolean
    disease?: boolean
    severity?: boolean
    clusterId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    cluster?: boolean | LocationClusterDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["alert"]>

  export type AlertSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    message?: boolean
    description?: boolean
    disease?: boolean
    severity?: boolean
    clusterId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    cluster?: boolean | LocationClusterDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["alert"]>

  export type AlertSelectScalar = {
    id?: boolean
    message?: boolean
    description?: boolean
    disease?: boolean
    severity?: boolean
    clusterId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AlertOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "message" | "description" | "disease" | "severity" | "clusterId" | "createdAt" | "updatedAt", ExtArgs["result"]["alert"]>
  export type AlertInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cluster?: boolean | LocationClusterDefaultArgs<ExtArgs>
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
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      message: string
      description: string
      disease: $Enums.Disease
      severity: $Enums.Severity
      clusterId: number
      createdAt: Date
      updatedAt: Date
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
    readonly description: FieldRef<"Alert", 'String'>
    readonly disease: FieldRef<"Alert", 'Disease'>
    readonly severity: FieldRef<"Alert", 'Severity'>
    readonly clusterId: FieldRef<"Alert", 'Int'>
    readonly createdAt: FieldRef<"Alert", 'DateTime'>
    readonly updatedAt: FieldRef<"Alert", 'DateTime'>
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


  export const HealthOfficialScalarFieldEnum: {
    id: 'id',
    cognitoId: 'cognitoId',
    name: 'name',
    email: 'email',
    role: 'role',
    phone: 'phone',
    abhaId: 'abhaId',
    age: 'age',
    locationId: 'locationId',
    licenseNumber: 'licenseNumber',
    hospitalName: 'hospitalName',
    hospitalLocationId: 'hospitalLocationId',
    bedsAvailable: 'bedsAvailable',
    specialization: 'specialization',
    doctorsAvailable: 'doctorsAvailable',
    emergencyContact: 'emergencyContact',
    emergencyWardsAvailable: 'emergencyWardsAvailable',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type HealthOfficialScalarFieldEnum = (typeof HealthOfficialScalarFieldEnum)[keyof typeof HealthOfficialScalarFieldEnum]


  export const VolunteerScalarFieldEnum: {
    id: 'id',
    cognitoId: 'cognitoId',
    name: 'name',
    email: 'email',
    role: 'role',
    phone: 'phone',
    age: 'age',
    locationId: 'locationId',
    activeAssignments: 'activeAssignments',
    tasksCompleted: 'tasksCompleted',
    peopleHelped: 'peopleHelped',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type VolunteerScalarFieldEnum = (typeof VolunteerScalarFieldEnum)[keyof typeof VolunteerScalarFieldEnum]


  export const CommunityUserScalarFieldEnum: {
    id: 'id',
    cognitoId: 'cognitoId',
    name: 'name',
    email: 'email',
    role: 'role',
    phone: 'phone',
    age: 'age',
    locationId: 'locationId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CommunityUserScalarFieldEnum = (typeof CommunityUserScalarFieldEnum)[keyof typeof CommunityUserScalarFieldEnum]


  export const AdminScalarFieldEnum: {
    id: 'id',
    cognitoId: 'cognitoId',
    name: 'name',
    email: 'email',
    role: 'role',
    phone: 'phone',
    age: 'age',
    locationId: 'locationId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AdminScalarFieldEnum = (typeof AdminScalarFieldEnum)[keyof typeof AdminScalarFieldEnum]


  export const HealthReportSelfScalarFieldEnum: {
    id: 'id',
    communityUserId: 'communityUserId',
    healthOfficialId: 'healthOfficialId',
    volunteerId: 'volunteerId',
    userType: 'userType',
    symptoms: 'symptoms',
    diseasePredicted: 'diseasePredicted',
    severity: 'severity',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type HealthReportSelfScalarFieldEnum = (typeof HealthReportSelfScalarFieldEnum)[keyof typeof HealthReportSelfScalarFieldEnum]


  export const HealthReportOthersScalarFieldEnum: {
    id: 'id',
    reporterId: 'reporterId',
    patientName: 'patientName',
    patientAge: 'patientAge',
    patientGender: 'patientGender',
    patientPhone: 'patientPhone',
    patientLocationId: 'patientLocationId',
    symptoms: 'symptoms',
    diseasePredicted: 'diseasePredicted',
    severity: 'severity',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type HealthReportOthersScalarFieldEnum = (typeof HealthReportOthersScalarFieldEnum)[keyof typeof HealthReportOthersScalarFieldEnum]


  export const TaskScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    type: 'type',
    priority: 'priority',
    dateCompleted: 'dateCompleted',
    status: 'status',
    locationId: 'locationId',
    volunteerId: 'volunteerId',
    healthOfficialId: 'healthOfficialId',
    volunteerRequired: 'volunteerRequired',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TaskScalarFieldEnum = (typeof TaskScalarFieldEnum)[keyof typeof TaskScalarFieldEnum]


  export const LocationScalarFieldEnum: {
    id: 'id',
    address: 'address',
    city: 'city',
    state: 'state',
    country: 'country',
    postalCode: 'postalCode',
    clusterId: 'clusterId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type LocationScalarFieldEnum = (typeof LocationScalarFieldEnum)[keyof typeof LocationScalarFieldEnum]


  export const WaterQualityReportScalarFieldEnum: {
    id: 'id',
    communityUserId: 'communityUserId',
    healthOfficialId: 'healthOfficialId',
    volunteerId: 'volunteerId',
    userType: 'userType',
    turbidity: 'turbidity',
    phLevel: 'phLevel',
    hardness: 'hardness',
    tds: 'tds',
    chloramines: 'chloramines',
    suflates: 'suflates',
    conductivity: 'conductivity',
    organicCarbon: 'organicCarbon',
    trihalomethanes: 'trihalomethanes',
    waterTaste: 'waterTaste',
    waterLooks: 'waterLooks',
    waterSource: 'waterSource',
    qualityPredicted: 'qualityPredicted',
    deviceId: 'deviceId',
    locationId: 'locationId',
    status: 'status',
    createdAt: 'createdAt'
  };

  export type WaterQualityReportScalarFieldEnum = (typeof WaterQualityReportScalarFieldEnum)[keyof typeof WaterQualityReportScalarFieldEnum]


  export const LocationClusterScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type LocationClusterScalarFieldEnum = (typeof LocationClusterScalarFieldEnum)[keyof typeof LocationClusterScalarFieldEnum]


  export const AlertScalarFieldEnum: {
    id: 'id',
    message: 'message',
    description: 'description',
    disease: 'disease',
    severity: 'severity',
    clusterId: 'clusterId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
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
   * Reference to a field of type 'Specialization[]'
   */
  export type ListEnumSpecializationFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Specialization[]'>
    


  /**
   * Reference to a field of type 'Specialization'
   */
  export type EnumSpecializationFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Specialization'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Disease'
   */
  export type EnumDiseaseFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Disease'>
    


  /**
   * Reference to a field of type 'Disease[]'
   */
  export type ListEnumDiseaseFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Disease[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Gender'
   */
  export type EnumGenderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Gender'>
    


  /**
   * Reference to a field of type 'Gender[]'
   */
  export type ListEnumGenderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Gender[]'>
    


  /**
   * Reference to a field of type 'ReportStatus'
   */
  export type EnumReportStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReportStatus'>
    


  /**
   * Reference to a field of type 'ReportStatus[]'
   */
  export type ListEnumReportStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReportStatus[]'>
    


  /**
   * Reference to a field of type 'TaskType'
   */
  export type EnumTaskTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TaskType'>
    


  /**
   * Reference to a field of type 'TaskType[]'
   */
  export type ListEnumTaskTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TaskType[]'>
    


  /**
   * Reference to a field of type 'TaskPriority'
   */
  export type EnumTaskPriorityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TaskPriority'>
    


  /**
   * Reference to a field of type 'TaskPriority[]'
   */
  export type ListEnumTaskPriorityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TaskPriority[]'>
    


  /**
   * Reference to a field of type 'TaskStatus'
   */
  export type EnumTaskStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TaskStatus'>
    


  /**
   * Reference to a field of type 'TaskStatus[]'
   */
  export type ListEnumTaskStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TaskStatus[]'>
    


  /**
   * Reference to a field of type 'WaterTaste'
   */
  export type EnumWaterTasteFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WaterTaste'>
    


  /**
   * Reference to a field of type 'WaterTaste[]'
   */
  export type ListEnumWaterTasteFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WaterTaste[]'>
    


  /**
   * Reference to a field of type 'WaterLooks'
   */
  export type EnumWaterLooksFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WaterLooks'>
    


  /**
   * Reference to a field of type 'WaterLooks[]'
   */
  export type ListEnumWaterLooksFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WaterLooks[]'>
    


  /**
   * Reference to a field of type 'WaterSource'
   */
  export type EnumWaterSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WaterSource'>
    


  /**
   * Reference to a field of type 'WaterSource[]'
   */
  export type ListEnumWaterSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WaterSource[]'>
    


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


  export type HealthOfficialWhereInput = {
    AND?: HealthOfficialWhereInput | HealthOfficialWhereInput[]
    OR?: HealthOfficialWhereInput[]
    NOT?: HealthOfficialWhereInput | HealthOfficialWhereInput[]
    id?: IntFilter<"HealthOfficial"> | number
    cognitoId?: StringFilter<"HealthOfficial"> | string
    name?: StringFilter<"HealthOfficial"> | string
    email?: StringFilter<"HealthOfficial"> | string
    role?: EnumRoleFilter<"HealthOfficial"> | $Enums.Role
    phone?: StringFilter<"HealthOfficial"> | string
    abhaId?: StringNullableFilter<"HealthOfficial"> | string | null
    age?: IntNullableFilter<"HealthOfficial"> | number | null
    locationId?: IntFilter<"HealthOfficial"> | number
    licenseNumber?: StringNullableFilter<"HealthOfficial"> | string | null
    hospitalName?: StringNullableFilter<"HealthOfficial"> | string | null
    hospitalLocationId?: IntNullableFilter<"HealthOfficial"> | number | null
    bedsAvailable?: IntNullableFilter<"HealthOfficial"> | number | null
    specialization?: EnumSpecializationNullableListFilter<"HealthOfficial">
    doctorsAvailable?: IntNullableFilter<"HealthOfficial"> | number | null
    emergencyContact?: StringNullableFilter<"HealthOfficial"> | string | null
    emergencyWardsAvailable?: IntNullableFilter<"HealthOfficial"> | number | null
    createdAt?: DateTimeFilter<"HealthOfficial"> | Date | string
    updatedAt?: DateTimeFilter<"HealthOfficial"> | Date | string
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
    hospitalLocation?: XOR<LocationNullableScalarRelationFilter, LocationWhereInput> | null
    reports?: HealthReportSelfListRelationFilter
    tasks?: TaskListRelationFilter
    waterQualityReports?: WaterQualityReportListRelationFilter
  }

  export type HealthOfficialOrderByWithRelationInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    abhaId?: SortOrderInput | SortOrder
    age?: SortOrderInput | SortOrder
    locationId?: SortOrder
    licenseNumber?: SortOrderInput | SortOrder
    hospitalName?: SortOrderInput | SortOrder
    hospitalLocationId?: SortOrderInput | SortOrder
    bedsAvailable?: SortOrderInput | SortOrder
    specialization?: SortOrder
    doctorsAvailable?: SortOrderInput | SortOrder
    emergencyContact?: SortOrderInput | SortOrder
    emergencyWardsAvailable?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    location?: LocationOrderByWithRelationInput
    hospitalLocation?: LocationOrderByWithRelationInput
    reports?: HealthReportSelfOrderByRelationAggregateInput
    tasks?: TaskOrderByRelationAggregateInput
    waterQualityReports?: WaterQualityReportOrderByRelationAggregateInput
  }

  export type HealthOfficialWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    cognitoId?: string
    email?: string
    abhaId?: string
    licenseNumber?: string
    AND?: HealthOfficialWhereInput | HealthOfficialWhereInput[]
    OR?: HealthOfficialWhereInput[]
    NOT?: HealthOfficialWhereInput | HealthOfficialWhereInput[]
    name?: StringFilter<"HealthOfficial"> | string
    role?: EnumRoleFilter<"HealthOfficial"> | $Enums.Role
    phone?: StringFilter<"HealthOfficial"> | string
    age?: IntNullableFilter<"HealthOfficial"> | number | null
    locationId?: IntFilter<"HealthOfficial"> | number
    hospitalName?: StringNullableFilter<"HealthOfficial"> | string | null
    hospitalLocationId?: IntNullableFilter<"HealthOfficial"> | number | null
    bedsAvailable?: IntNullableFilter<"HealthOfficial"> | number | null
    specialization?: EnumSpecializationNullableListFilter<"HealthOfficial">
    doctorsAvailable?: IntNullableFilter<"HealthOfficial"> | number | null
    emergencyContact?: StringNullableFilter<"HealthOfficial"> | string | null
    emergencyWardsAvailable?: IntNullableFilter<"HealthOfficial"> | number | null
    createdAt?: DateTimeFilter<"HealthOfficial"> | Date | string
    updatedAt?: DateTimeFilter<"HealthOfficial"> | Date | string
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
    hospitalLocation?: XOR<LocationNullableScalarRelationFilter, LocationWhereInput> | null
    reports?: HealthReportSelfListRelationFilter
    tasks?: TaskListRelationFilter
    waterQualityReports?: WaterQualityReportListRelationFilter
  }, "id" | "cognitoId" | "email" | "abhaId" | "licenseNumber">

  export type HealthOfficialOrderByWithAggregationInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    abhaId?: SortOrderInput | SortOrder
    age?: SortOrderInput | SortOrder
    locationId?: SortOrder
    licenseNumber?: SortOrderInput | SortOrder
    hospitalName?: SortOrderInput | SortOrder
    hospitalLocationId?: SortOrderInput | SortOrder
    bedsAvailable?: SortOrderInput | SortOrder
    specialization?: SortOrder
    doctorsAvailable?: SortOrderInput | SortOrder
    emergencyContact?: SortOrderInput | SortOrder
    emergencyWardsAvailable?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: HealthOfficialCountOrderByAggregateInput
    _avg?: HealthOfficialAvgOrderByAggregateInput
    _max?: HealthOfficialMaxOrderByAggregateInput
    _min?: HealthOfficialMinOrderByAggregateInput
    _sum?: HealthOfficialSumOrderByAggregateInput
  }

  export type HealthOfficialScalarWhereWithAggregatesInput = {
    AND?: HealthOfficialScalarWhereWithAggregatesInput | HealthOfficialScalarWhereWithAggregatesInput[]
    OR?: HealthOfficialScalarWhereWithAggregatesInput[]
    NOT?: HealthOfficialScalarWhereWithAggregatesInput | HealthOfficialScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"HealthOfficial"> | number
    cognitoId?: StringWithAggregatesFilter<"HealthOfficial"> | string
    name?: StringWithAggregatesFilter<"HealthOfficial"> | string
    email?: StringWithAggregatesFilter<"HealthOfficial"> | string
    role?: EnumRoleWithAggregatesFilter<"HealthOfficial"> | $Enums.Role
    phone?: StringWithAggregatesFilter<"HealthOfficial"> | string
    abhaId?: StringNullableWithAggregatesFilter<"HealthOfficial"> | string | null
    age?: IntNullableWithAggregatesFilter<"HealthOfficial"> | number | null
    locationId?: IntWithAggregatesFilter<"HealthOfficial"> | number
    licenseNumber?: StringNullableWithAggregatesFilter<"HealthOfficial"> | string | null
    hospitalName?: StringNullableWithAggregatesFilter<"HealthOfficial"> | string | null
    hospitalLocationId?: IntNullableWithAggregatesFilter<"HealthOfficial"> | number | null
    bedsAvailable?: IntNullableWithAggregatesFilter<"HealthOfficial"> | number | null
    specialization?: EnumSpecializationNullableListFilter<"HealthOfficial">
    doctorsAvailable?: IntNullableWithAggregatesFilter<"HealthOfficial"> | number | null
    emergencyContact?: StringNullableWithAggregatesFilter<"HealthOfficial"> | string | null
    emergencyWardsAvailable?: IntNullableWithAggregatesFilter<"HealthOfficial"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"HealthOfficial"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"HealthOfficial"> | Date | string
  }

  export type VolunteerWhereInput = {
    AND?: VolunteerWhereInput | VolunteerWhereInput[]
    OR?: VolunteerWhereInput[]
    NOT?: VolunteerWhereInput | VolunteerWhereInput[]
    id?: IntFilter<"Volunteer"> | number
    cognitoId?: StringFilter<"Volunteer"> | string
    name?: StringFilter<"Volunteer"> | string
    email?: StringFilter<"Volunteer"> | string
    role?: EnumRoleFilter<"Volunteer"> | $Enums.Role
    phone?: StringFilter<"Volunteer"> | string
    age?: IntNullableFilter<"Volunteer"> | number | null
    locationId?: IntFilter<"Volunteer"> | number
    activeAssignments?: IntFilter<"Volunteer"> | number
    tasksCompleted?: IntFilter<"Volunteer"> | number
    peopleHelped?: IntFilter<"Volunteer"> | number
    createdAt?: DateTimeFilter<"Volunteer"> | Date | string
    updatedAt?: DateTimeFilter<"Volunteer"> | Date | string
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
    tasks?: TaskListRelationFilter
    reports?: HealthReportSelfListRelationFilter
    healthReportOthers?: HealthReportOthersListRelationFilter
    waterQualityReports?: WaterQualityReportListRelationFilter
  }

  export type VolunteerOrderByWithRelationInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    age?: SortOrderInput | SortOrder
    locationId?: SortOrder
    activeAssignments?: SortOrder
    tasksCompleted?: SortOrder
    peopleHelped?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    location?: LocationOrderByWithRelationInput
    tasks?: TaskOrderByRelationAggregateInput
    reports?: HealthReportSelfOrderByRelationAggregateInput
    healthReportOthers?: HealthReportOthersOrderByRelationAggregateInput
    waterQualityReports?: WaterQualityReportOrderByRelationAggregateInput
  }

  export type VolunteerWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    cognitoId?: string
    email?: string
    AND?: VolunteerWhereInput | VolunteerWhereInput[]
    OR?: VolunteerWhereInput[]
    NOT?: VolunteerWhereInput | VolunteerWhereInput[]
    name?: StringFilter<"Volunteer"> | string
    role?: EnumRoleFilter<"Volunteer"> | $Enums.Role
    phone?: StringFilter<"Volunteer"> | string
    age?: IntNullableFilter<"Volunteer"> | number | null
    locationId?: IntFilter<"Volunteer"> | number
    activeAssignments?: IntFilter<"Volunteer"> | number
    tasksCompleted?: IntFilter<"Volunteer"> | number
    peopleHelped?: IntFilter<"Volunteer"> | number
    createdAt?: DateTimeFilter<"Volunteer"> | Date | string
    updatedAt?: DateTimeFilter<"Volunteer"> | Date | string
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
    tasks?: TaskListRelationFilter
    reports?: HealthReportSelfListRelationFilter
    healthReportOthers?: HealthReportOthersListRelationFilter
    waterQualityReports?: WaterQualityReportListRelationFilter
  }, "id" | "cognitoId" | "email">

  export type VolunteerOrderByWithAggregationInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    age?: SortOrderInput | SortOrder
    locationId?: SortOrder
    activeAssignments?: SortOrder
    tasksCompleted?: SortOrder
    peopleHelped?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: VolunteerCountOrderByAggregateInput
    _avg?: VolunteerAvgOrderByAggregateInput
    _max?: VolunteerMaxOrderByAggregateInput
    _min?: VolunteerMinOrderByAggregateInput
    _sum?: VolunteerSumOrderByAggregateInput
  }

  export type VolunteerScalarWhereWithAggregatesInput = {
    AND?: VolunteerScalarWhereWithAggregatesInput | VolunteerScalarWhereWithAggregatesInput[]
    OR?: VolunteerScalarWhereWithAggregatesInput[]
    NOT?: VolunteerScalarWhereWithAggregatesInput | VolunteerScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Volunteer"> | number
    cognitoId?: StringWithAggregatesFilter<"Volunteer"> | string
    name?: StringWithAggregatesFilter<"Volunteer"> | string
    email?: StringWithAggregatesFilter<"Volunteer"> | string
    role?: EnumRoleWithAggregatesFilter<"Volunteer"> | $Enums.Role
    phone?: StringWithAggregatesFilter<"Volunteer"> | string
    age?: IntNullableWithAggregatesFilter<"Volunteer"> | number | null
    locationId?: IntWithAggregatesFilter<"Volunteer"> | number
    activeAssignments?: IntWithAggregatesFilter<"Volunteer"> | number
    tasksCompleted?: IntWithAggregatesFilter<"Volunteer"> | number
    peopleHelped?: IntWithAggregatesFilter<"Volunteer"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Volunteer"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Volunteer"> | Date | string
  }

  export type CommunityUserWhereInput = {
    AND?: CommunityUserWhereInput | CommunityUserWhereInput[]
    OR?: CommunityUserWhereInput[]
    NOT?: CommunityUserWhereInput | CommunityUserWhereInput[]
    id?: IntFilter<"CommunityUser"> | number
    cognitoId?: StringFilter<"CommunityUser"> | string
    name?: StringFilter<"CommunityUser"> | string
    email?: StringFilter<"CommunityUser"> | string
    role?: EnumRoleFilter<"CommunityUser"> | $Enums.Role
    phone?: StringFilter<"CommunityUser"> | string
    age?: IntNullableFilter<"CommunityUser"> | number | null
    locationId?: IntFilter<"CommunityUser"> | number
    createdAt?: DateTimeFilter<"CommunityUser"> | Date | string
    updatedAt?: DateTimeFilter<"CommunityUser"> | Date | string
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
    reports?: HealthReportSelfListRelationFilter
    waterQualityReports?: WaterQualityReportListRelationFilter
  }

  export type CommunityUserOrderByWithRelationInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    age?: SortOrderInput | SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    location?: LocationOrderByWithRelationInput
    reports?: HealthReportSelfOrderByRelationAggregateInput
    waterQualityReports?: WaterQualityReportOrderByRelationAggregateInput
  }

  export type CommunityUserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    cognitoId?: string
    email?: string
    AND?: CommunityUserWhereInput | CommunityUserWhereInput[]
    OR?: CommunityUserWhereInput[]
    NOT?: CommunityUserWhereInput | CommunityUserWhereInput[]
    name?: StringFilter<"CommunityUser"> | string
    role?: EnumRoleFilter<"CommunityUser"> | $Enums.Role
    phone?: StringFilter<"CommunityUser"> | string
    age?: IntNullableFilter<"CommunityUser"> | number | null
    locationId?: IntFilter<"CommunityUser"> | number
    createdAt?: DateTimeFilter<"CommunityUser"> | Date | string
    updatedAt?: DateTimeFilter<"CommunityUser"> | Date | string
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
    reports?: HealthReportSelfListRelationFilter
    waterQualityReports?: WaterQualityReportListRelationFilter
  }, "id" | "cognitoId" | "email">

  export type CommunityUserOrderByWithAggregationInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    age?: SortOrderInput | SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: CommunityUserCountOrderByAggregateInput
    _avg?: CommunityUserAvgOrderByAggregateInput
    _max?: CommunityUserMaxOrderByAggregateInput
    _min?: CommunityUserMinOrderByAggregateInput
    _sum?: CommunityUserSumOrderByAggregateInput
  }

  export type CommunityUserScalarWhereWithAggregatesInput = {
    AND?: CommunityUserScalarWhereWithAggregatesInput | CommunityUserScalarWhereWithAggregatesInput[]
    OR?: CommunityUserScalarWhereWithAggregatesInput[]
    NOT?: CommunityUserScalarWhereWithAggregatesInput | CommunityUserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"CommunityUser"> | number
    cognitoId?: StringWithAggregatesFilter<"CommunityUser"> | string
    name?: StringWithAggregatesFilter<"CommunityUser"> | string
    email?: StringWithAggregatesFilter<"CommunityUser"> | string
    role?: EnumRoleWithAggregatesFilter<"CommunityUser"> | $Enums.Role
    phone?: StringWithAggregatesFilter<"CommunityUser"> | string
    age?: IntNullableWithAggregatesFilter<"CommunityUser"> | number | null
    locationId?: IntWithAggregatesFilter<"CommunityUser"> | number
    createdAt?: DateTimeWithAggregatesFilter<"CommunityUser"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"CommunityUser"> | Date | string
  }

  export type AdminWhereInput = {
    AND?: AdminWhereInput | AdminWhereInput[]
    OR?: AdminWhereInput[]
    NOT?: AdminWhereInput | AdminWhereInput[]
    id?: IntFilter<"Admin"> | number
    cognitoId?: StringFilter<"Admin"> | string
    name?: StringFilter<"Admin"> | string
    email?: StringFilter<"Admin"> | string
    role?: EnumRoleFilter<"Admin"> | $Enums.Role
    phone?: StringFilter<"Admin"> | string
    age?: IntNullableFilter<"Admin"> | number | null
    locationId?: IntFilter<"Admin"> | number
    createdAt?: DateTimeFilter<"Admin"> | Date | string
    updatedAt?: DateTimeFilter<"Admin"> | Date | string
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
  }

  export type AdminOrderByWithRelationInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    age?: SortOrderInput | SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    location?: LocationOrderByWithRelationInput
  }

  export type AdminWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    cognitoId?: string
    email?: string
    AND?: AdminWhereInput | AdminWhereInput[]
    OR?: AdminWhereInput[]
    NOT?: AdminWhereInput | AdminWhereInput[]
    name?: StringFilter<"Admin"> | string
    role?: EnumRoleFilter<"Admin"> | $Enums.Role
    phone?: StringFilter<"Admin"> | string
    age?: IntNullableFilter<"Admin"> | number | null
    locationId?: IntFilter<"Admin"> | number
    createdAt?: DateTimeFilter<"Admin"> | Date | string
    updatedAt?: DateTimeFilter<"Admin"> | Date | string
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
  }, "id" | "cognitoId" | "email">

  export type AdminOrderByWithAggregationInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    age?: SortOrderInput | SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AdminCountOrderByAggregateInput
    _avg?: AdminAvgOrderByAggregateInput
    _max?: AdminMaxOrderByAggregateInput
    _min?: AdminMinOrderByAggregateInput
    _sum?: AdminSumOrderByAggregateInput
  }

  export type AdminScalarWhereWithAggregatesInput = {
    AND?: AdminScalarWhereWithAggregatesInput | AdminScalarWhereWithAggregatesInput[]
    OR?: AdminScalarWhereWithAggregatesInput[]
    NOT?: AdminScalarWhereWithAggregatesInput | AdminScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Admin"> | number
    cognitoId?: StringWithAggregatesFilter<"Admin"> | string
    name?: StringWithAggregatesFilter<"Admin"> | string
    email?: StringWithAggregatesFilter<"Admin"> | string
    role?: EnumRoleWithAggregatesFilter<"Admin"> | $Enums.Role
    phone?: StringWithAggregatesFilter<"Admin"> | string
    age?: IntNullableWithAggregatesFilter<"Admin"> | number | null
    locationId?: IntWithAggregatesFilter<"Admin"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Admin"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Admin"> | Date | string
  }

  export type HealthReportSelfWhereInput = {
    AND?: HealthReportSelfWhereInput | HealthReportSelfWhereInput[]
    OR?: HealthReportSelfWhereInput[]
    NOT?: HealthReportSelfWhereInput | HealthReportSelfWhereInput[]
    id?: IntFilter<"HealthReportSelf"> | number
    communityUserId?: StringNullableFilter<"HealthReportSelf"> | string | null
    healthOfficialId?: StringNullableFilter<"HealthReportSelf"> | string | null
    volunteerId?: StringNullableFilter<"HealthReportSelf"> | string | null
    userType?: EnumRoleFilter<"HealthReportSelf"> | $Enums.Role
    symptoms?: StringNullableListFilter<"HealthReportSelf">
    diseasePredicted?: EnumDiseaseFilter<"HealthReportSelf"> | $Enums.Disease
    severity?: FloatFilter<"HealthReportSelf"> | number
    createdAt?: DateTimeFilter<"HealthReportSelf"> | Date | string
    updatedAt?: DateTimeFilter<"HealthReportSelf"> | Date | string
    healthOfficial?: XOR<HealthOfficialNullableScalarRelationFilter, HealthOfficialWhereInput> | null
    volunteer?: XOR<VolunteerNullableScalarRelationFilter, VolunteerWhereInput> | null
    communityUser?: XOR<CommunityUserNullableScalarRelationFilter, CommunityUserWhereInput> | null
  }

  export type HealthReportSelfOrderByWithRelationInput = {
    id?: SortOrder
    communityUserId?: SortOrderInput | SortOrder
    healthOfficialId?: SortOrderInput | SortOrder
    volunteerId?: SortOrderInput | SortOrder
    userType?: SortOrder
    symptoms?: SortOrder
    diseasePredicted?: SortOrder
    severity?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    healthOfficial?: HealthOfficialOrderByWithRelationInput
    volunteer?: VolunteerOrderByWithRelationInput
    communityUser?: CommunityUserOrderByWithRelationInput
  }

  export type HealthReportSelfWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: HealthReportSelfWhereInput | HealthReportSelfWhereInput[]
    OR?: HealthReportSelfWhereInput[]
    NOT?: HealthReportSelfWhereInput | HealthReportSelfWhereInput[]
    communityUserId?: StringNullableFilter<"HealthReportSelf"> | string | null
    healthOfficialId?: StringNullableFilter<"HealthReportSelf"> | string | null
    volunteerId?: StringNullableFilter<"HealthReportSelf"> | string | null
    userType?: EnumRoleFilter<"HealthReportSelf"> | $Enums.Role
    symptoms?: StringNullableListFilter<"HealthReportSelf">
    diseasePredicted?: EnumDiseaseFilter<"HealthReportSelf"> | $Enums.Disease
    severity?: FloatFilter<"HealthReportSelf"> | number
    createdAt?: DateTimeFilter<"HealthReportSelf"> | Date | string
    updatedAt?: DateTimeFilter<"HealthReportSelf"> | Date | string
    healthOfficial?: XOR<HealthOfficialNullableScalarRelationFilter, HealthOfficialWhereInput> | null
    volunteer?: XOR<VolunteerNullableScalarRelationFilter, VolunteerWhereInput> | null
    communityUser?: XOR<CommunityUserNullableScalarRelationFilter, CommunityUserWhereInput> | null
  }, "id">

  export type HealthReportSelfOrderByWithAggregationInput = {
    id?: SortOrder
    communityUserId?: SortOrderInput | SortOrder
    healthOfficialId?: SortOrderInput | SortOrder
    volunteerId?: SortOrderInput | SortOrder
    userType?: SortOrder
    symptoms?: SortOrder
    diseasePredicted?: SortOrder
    severity?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: HealthReportSelfCountOrderByAggregateInput
    _avg?: HealthReportSelfAvgOrderByAggregateInput
    _max?: HealthReportSelfMaxOrderByAggregateInput
    _min?: HealthReportSelfMinOrderByAggregateInput
    _sum?: HealthReportSelfSumOrderByAggregateInput
  }

  export type HealthReportSelfScalarWhereWithAggregatesInput = {
    AND?: HealthReportSelfScalarWhereWithAggregatesInput | HealthReportSelfScalarWhereWithAggregatesInput[]
    OR?: HealthReportSelfScalarWhereWithAggregatesInput[]
    NOT?: HealthReportSelfScalarWhereWithAggregatesInput | HealthReportSelfScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"HealthReportSelf"> | number
    communityUserId?: StringNullableWithAggregatesFilter<"HealthReportSelf"> | string | null
    healthOfficialId?: StringNullableWithAggregatesFilter<"HealthReportSelf"> | string | null
    volunteerId?: StringNullableWithAggregatesFilter<"HealthReportSelf"> | string | null
    userType?: EnumRoleWithAggregatesFilter<"HealthReportSelf"> | $Enums.Role
    symptoms?: StringNullableListFilter<"HealthReportSelf">
    diseasePredicted?: EnumDiseaseWithAggregatesFilter<"HealthReportSelf"> | $Enums.Disease
    severity?: FloatWithAggregatesFilter<"HealthReportSelf"> | number
    createdAt?: DateTimeWithAggregatesFilter<"HealthReportSelf"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"HealthReportSelf"> | Date | string
  }

  export type HealthReportOthersWhereInput = {
    AND?: HealthReportOthersWhereInput | HealthReportOthersWhereInput[]
    OR?: HealthReportOthersWhereInput[]
    NOT?: HealthReportOthersWhereInput | HealthReportOthersWhereInput[]
    id?: IntFilter<"HealthReportOthers"> | number
    reporterId?: StringFilter<"HealthReportOthers"> | string
    patientName?: StringFilter<"HealthReportOthers"> | string
    patientAge?: IntFilter<"HealthReportOthers"> | number
    patientGender?: EnumGenderFilter<"HealthReportOthers"> | $Enums.Gender
    patientPhone?: StringFilter<"HealthReportOthers"> | string
    patientLocationId?: IntFilter<"HealthReportOthers"> | number
    symptoms?: StringNullableListFilter<"HealthReportOthers">
    diseasePredicted?: EnumDiseaseFilter<"HealthReportOthers"> | $Enums.Disease
    severity?: FloatFilter<"HealthReportOthers"> | number
    status?: EnumReportStatusFilter<"HealthReportOthers"> | $Enums.ReportStatus
    createdAt?: DateTimeFilter<"HealthReportOthers"> | Date | string
    updatedAt?: DateTimeFilter<"HealthReportOthers"> | Date | string
    reporter?: XOR<VolunteerScalarRelationFilter, VolunteerWhereInput>
    patientLocation?: XOR<LocationScalarRelationFilter, LocationWhereInput>
  }

  export type HealthReportOthersOrderByWithRelationInput = {
    id?: SortOrder
    reporterId?: SortOrder
    patientName?: SortOrder
    patientAge?: SortOrder
    patientGender?: SortOrder
    patientPhone?: SortOrder
    patientLocationId?: SortOrder
    symptoms?: SortOrder
    diseasePredicted?: SortOrder
    severity?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    reporter?: VolunteerOrderByWithRelationInput
    patientLocation?: LocationOrderByWithRelationInput
  }

  export type HealthReportOthersWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: HealthReportOthersWhereInput | HealthReportOthersWhereInput[]
    OR?: HealthReportOthersWhereInput[]
    NOT?: HealthReportOthersWhereInput | HealthReportOthersWhereInput[]
    reporterId?: StringFilter<"HealthReportOthers"> | string
    patientName?: StringFilter<"HealthReportOthers"> | string
    patientAge?: IntFilter<"HealthReportOthers"> | number
    patientGender?: EnumGenderFilter<"HealthReportOthers"> | $Enums.Gender
    patientPhone?: StringFilter<"HealthReportOthers"> | string
    patientLocationId?: IntFilter<"HealthReportOthers"> | number
    symptoms?: StringNullableListFilter<"HealthReportOthers">
    diseasePredicted?: EnumDiseaseFilter<"HealthReportOthers"> | $Enums.Disease
    severity?: FloatFilter<"HealthReportOthers"> | number
    status?: EnumReportStatusFilter<"HealthReportOthers"> | $Enums.ReportStatus
    createdAt?: DateTimeFilter<"HealthReportOthers"> | Date | string
    updatedAt?: DateTimeFilter<"HealthReportOthers"> | Date | string
    reporter?: XOR<VolunteerScalarRelationFilter, VolunteerWhereInput>
    patientLocation?: XOR<LocationScalarRelationFilter, LocationWhereInput>
  }, "id">

  export type HealthReportOthersOrderByWithAggregationInput = {
    id?: SortOrder
    reporterId?: SortOrder
    patientName?: SortOrder
    patientAge?: SortOrder
    patientGender?: SortOrder
    patientPhone?: SortOrder
    patientLocationId?: SortOrder
    symptoms?: SortOrder
    diseasePredicted?: SortOrder
    severity?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: HealthReportOthersCountOrderByAggregateInput
    _avg?: HealthReportOthersAvgOrderByAggregateInput
    _max?: HealthReportOthersMaxOrderByAggregateInput
    _min?: HealthReportOthersMinOrderByAggregateInput
    _sum?: HealthReportOthersSumOrderByAggregateInput
  }

  export type HealthReportOthersScalarWhereWithAggregatesInput = {
    AND?: HealthReportOthersScalarWhereWithAggregatesInput | HealthReportOthersScalarWhereWithAggregatesInput[]
    OR?: HealthReportOthersScalarWhereWithAggregatesInput[]
    NOT?: HealthReportOthersScalarWhereWithAggregatesInput | HealthReportOthersScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"HealthReportOthers"> | number
    reporterId?: StringWithAggregatesFilter<"HealthReportOthers"> | string
    patientName?: StringWithAggregatesFilter<"HealthReportOthers"> | string
    patientAge?: IntWithAggregatesFilter<"HealthReportOthers"> | number
    patientGender?: EnumGenderWithAggregatesFilter<"HealthReportOthers"> | $Enums.Gender
    patientPhone?: StringWithAggregatesFilter<"HealthReportOthers"> | string
    patientLocationId?: IntWithAggregatesFilter<"HealthReportOthers"> | number
    symptoms?: StringNullableListFilter<"HealthReportOthers">
    diseasePredicted?: EnumDiseaseWithAggregatesFilter<"HealthReportOthers"> | $Enums.Disease
    severity?: FloatWithAggregatesFilter<"HealthReportOthers"> | number
    status?: EnumReportStatusWithAggregatesFilter<"HealthReportOthers"> | $Enums.ReportStatus
    createdAt?: DateTimeWithAggregatesFilter<"HealthReportOthers"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"HealthReportOthers"> | Date | string
  }

  export type TaskWhereInput = {
    AND?: TaskWhereInput | TaskWhereInput[]
    OR?: TaskWhereInput[]
    NOT?: TaskWhereInput | TaskWhereInput[]
    id?: IntFilter<"Task"> | number
    name?: StringNullableFilter<"Task"> | string | null
    description?: StringNullableFilter<"Task"> | string | null
    type?: EnumTaskTypeFilter<"Task"> | $Enums.TaskType
    priority?: EnumTaskPriorityFilter<"Task"> | $Enums.TaskPriority
    dateCompleted?: DateTimeNullableFilter<"Task"> | Date | string | null
    status?: EnumTaskStatusFilter<"Task"> | $Enums.TaskStatus
    locationId?: IntFilter<"Task"> | number
    volunteerId?: StringNullableFilter<"Task"> | string | null
    healthOfficialId?: StringFilter<"Task"> | string
    volunteerRequired?: IntFilter<"Task"> | number
    createdAt?: DateTimeFilter<"Task"> | Date | string
    updatedAt?: DateTimeFilter<"Task"> | Date | string
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
    volunteer?: XOR<VolunteerNullableScalarRelationFilter, VolunteerWhereInput> | null
    healthOfficial?: XOR<HealthOfficialScalarRelationFilter, HealthOfficialWhereInput>
  }

  export type TaskOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    type?: SortOrder
    priority?: SortOrder
    dateCompleted?: SortOrderInput | SortOrder
    status?: SortOrder
    locationId?: SortOrder
    volunteerId?: SortOrderInput | SortOrder
    healthOfficialId?: SortOrder
    volunteerRequired?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    location?: LocationOrderByWithRelationInput
    volunteer?: VolunteerOrderByWithRelationInput
    healthOfficial?: HealthOfficialOrderByWithRelationInput
  }

  export type TaskWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: TaskWhereInput | TaskWhereInput[]
    OR?: TaskWhereInput[]
    NOT?: TaskWhereInput | TaskWhereInput[]
    name?: StringNullableFilter<"Task"> | string | null
    description?: StringNullableFilter<"Task"> | string | null
    type?: EnumTaskTypeFilter<"Task"> | $Enums.TaskType
    priority?: EnumTaskPriorityFilter<"Task"> | $Enums.TaskPriority
    dateCompleted?: DateTimeNullableFilter<"Task"> | Date | string | null
    status?: EnumTaskStatusFilter<"Task"> | $Enums.TaskStatus
    locationId?: IntFilter<"Task"> | number
    volunteerId?: StringNullableFilter<"Task"> | string | null
    healthOfficialId?: StringFilter<"Task"> | string
    volunteerRequired?: IntFilter<"Task"> | number
    createdAt?: DateTimeFilter<"Task"> | Date | string
    updatedAt?: DateTimeFilter<"Task"> | Date | string
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
    volunteer?: XOR<VolunteerNullableScalarRelationFilter, VolunteerWhereInput> | null
    healthOfficial?: XOR<HealthOfficialScalarRelationFilter, HealthOfficialWhereInput>
  }, "id">

  export type TaskOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    type?: SortOrder
    priority?: SortOrder
    dateCompleted?: SortOrderInput | SortOrder
    status?: SortOrder
    locationId?: SortOrder
    volunteerId?: SortOrderInput | SortOrder
    healthOfficialId?: SortOrder
    volunteerRequired?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TaskCountOrderByAggregateInput
    _avg?: TaskAvgOrderByAggregateInput
    _max?: TaskMaxOrderByAggregateInput
    _min?: TaskMinOrderByAggregateInput
    _sum?: TaskSumOrderByAggregateInput
  }

  export type TaskScalarWhereWithAggregatesInput = {
    AND?: TaskScalarWhereWithAggregatesInput | TaskScalarWhereWithAggregatesInput[]
    OR?: TaskScalarWhereWithAggregatesInput[]
    NOT?: TaskScalarWhereWithAggregatesInput | TaskScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Task"> | number
    name?: StringNullableWithAggregatesFilter<"Task"> | string | null
    description?: StringNullableWithAggregatesFilter<"Task"> | string | null
    type?: EnumTaskTypeWithAggregatesFilter<"Task"> | $Enums.TaskType
    priority?: EnumTaskPriorityWithAggregatesFilter<"Task"> | $Enums.TaskPriority
    dateCompleted?: DateTimeNullableWithAggregatesFilter<"Task"> | Date | string | null
    status?: EnumTaskStatusWithAggregatesFilter<"Task"> | $Enums.TaskStatus
    locationId?: IntWithAggregatesFilter<"Task"> | number
    volunteerId?: StringNullableWithAggregatesFilter<"Task"> | string | null
    healthOfficialId?: StringWithAggregatesFilter<"Task"> | string
    volunteerRequired?: IntWithAggregatesFilter<"Task"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Task"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Task"> | Date | string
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
    postalCode?: StringFilter<"Location"> | string
    clusterId?: IntNullableFilter<"Location"> | number | null
    createdAt?: DateTimeFilter<"Location"> | Date | string
    updatedAt?: DateTimeFilter<"Location"> | Date | string
    WaterQualityReport?: WaterQualityReportListRelationFilter
    cluster?: XOR<LocationClusterNullableScalarRelationFilter, LocationClusterWhereInput> | null
    healthOfficials?: HealthOfficialListRelationFilter
    hospitalHealthOfficials?: HealthOfficialListRelationFilter
    volunteers?: VolunteerListRelationFilter
    communityUsers?: CommunityUserListRelationFilter
    admins?: AdminListRelationFilter
    tasks?: TaskListRelationFilter
    healthReportOthers?: HealthReportOthersListRelationFilter
  }

  export type LocationOrderByWithRelationInput = {
    id?: SortOrder
    address?: SortOrder
    city?: SortOrder
    state?: SortOrder
    country?: SortOrder
    postalCode?: SortOrder
    clusterId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    WaterQualityReport?: WaterQualityReportOrderByRelationAggregateInput
    cluster?: LocationClusterOrderByWithRelationInput
    healthOfficials?: HealthOfficialOrderByRelationAggregateInput
    hospitalHealthOfficials?: HealthOfficialOrderByRelationAggregateInput
    volunteers?: VolunteerOrderByRelationAggregateInput
    communityUsers?: CommunityUserOrderByRelationAggregateInput
    admins?: AdminOrderByRelationAggregateInput
    tasks?: TaskOrderByRelationAggregateInput
    healthReportOthers?: HealthReportOthersOrderByRelationAggregateInput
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
    postalCode?: StringFilter<"Location"> | string
    clusterId?: IntNullableFilter<"Location"> | number | null
    createdAt?: DateTimeFilter<"Location"> | Date | string
    updatedAt?: DateTimeFilter<"Location"> | Date | string
    WaterQualityReport?: WaterQualityReportListRelationFilter
    cluster?: XOR<LocationClusterNullableScalarRelationFilter, LocationClusterWhereInput> | null
    healthOfficials?: HealthOfficialListRelationFilter
    hospitalHealthOfficials?: HealthOfficialListRelationFilter
    volunteers?: VolunteerListRelationFilter
    communityUsers?: CommunityUserListRelationFilter
    admins?: AdminListRelationFilter
    tasks?: TaskListRelationFilter
    healthReportOthers?: HealthReportOthersListRelationFilter
  }, "id">

  export type LocationOrderByWithAggregationInput = {
    id?: SortOrder
    address?: SortOrder
    city?: SortOrder
    state?: SortOrder
    country?: SortOrder
    postalCode?: SortOrder
    clusterId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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
    postalCode?: StringWithAggregatesFilter<"Location"> | string
    clusterId?: IntNullableWithAggregatesFilter<"Location"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"Location"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Location"> | Date | string
  }

  export type WaterQualityReportWhereInput = {
    AND?: WaterQualityReportWhereInput | WaterQualityReportWhereInput[]
    OR?: WaterQualityReportWhereInput[]
    NOT?: WaterQualityReportWhereInput | WaterQualityReportWhereInput[]
    id?: IntFilter<"WaterQualityReport"> | number
    communityUserId?: StringNullableFilter<"WaterQualityReport"> | string | null
    healthOfficialId?: StringNullableFilter<"WaterQualityReport"> | string | null
    volunteerId?: StringNullableFilter<"WaterQualityReport"> | string | null
    userType?: EnumRoleFilter<"WaterQualityReport"> | $Enums.Role
    turbidity?: FloatFilter<"WaterQualityReport"> | number
    phLevel?: FloatFilter<"WaterQualityReport"> | number
    hardness?: FloatFilter<"WaterQualityReport"> | number
    tds?: FloatFilter<"WaterQualityReport"> | number
    chloramines?: FloatFilter<"WaterQualityReport"> | number
    suflates?: FloatFilter<"WaterQualityReport"> | number
    conductivity?: FloatFilter<"WaterQualityReport"> | number
    organicCarbon?: FloatFilter<"WaterQualityReport"> | number
    trihalomethanes?: FloatFilter<"WaterQualityReport"> | number
    waterTaste?: EnumWaterTasteFilter<"WaterQualityReport"> | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFilter<"WaterQualityReport"> | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFilter<"WaterQualityReport"> | $Enums.WaterSource
    qualityPredicted?: FloatFilter<"WaterQualityReport"> | number
    deviceId?: IntFilter<"WaterQualityReport"> | number
    locationId?: IntFilter<"WaterQualityReport"> | number
    status?: EnumReportStatusFilter<"WaterQualityReport"> | $Enums.ReportStatus
    createdAt?: DateTimeFilter<"WaterQualityReport"> | Date | string
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
    volunteer?: XOR<VolunteerNullableScalarRelationFilter, VolunteerWhereInput> | null
    healthOfficial?: XOR<HealthOfficialNullableScalarRelationFilter, HealthOfficialWhereInput> | null
    communityUser?: XOR<CommunityUserNullableScalarRelationFilter, CommunityUserWhereInput> | null
  }

  export type WaterQualityReportOrderByWithRelationInput = {
    id?: SortOrder
    communityUserId?: SortOrderInput | SortOrder
    healthOfficialId?: SortOrderInput | SortOrder
    volunteerId?: SortOrderInput | SortOrder
    userType?: SortOrder
    turbidity?: SortOrder
    phLevel?: SortOrder
    hardness?: SortOrder
    tds?: SortOrder
    chloramines?: SortOrder
    suflates?: SortOrder
    conductivity?: SortOrder
    organicCarbon?: SortOrder
    trihalomethanes?: SortOrder
    waterTaste?: SortOrder
    waterLooks?: SortOrder
    waterSource?: SortOrder
    qualityPredicted?: SortOrder
    deviceId?: SortOrder
    locationId?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    location?: LocationOrderByWithRelationInput
    volunteer?: VolunteerOrderByWithRelationInput
    healthOfficial?: HealthOfficialOrderByWithRelationInput
    communityUser?: CommunityUserOrderByWithRelationInput
  }

  export type WaterQualityReportWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: WaterQualityReportWhereInput | WaterQualityReportWhereInput[]
    OR?: WaterQualityReportWhereInput[]
    NOT?: WaterQualityReportWhereInput | WaterQualityReportWhereInput[]
    communityUserId?: StringNullableFilter<"WaterQualityReport"> | string | null
    healthOfficialId?: StringNullableFilter<"WaterQualityReport"> | string | null
    volunteerId?: StringNullableFilter<"WaterQualityReport"> | string | null
    userType?: EnumRoleFilter<"WaterQualityReport"> | $Enums.Role
    turbidity?: FloatFilter<"WaterQualityReport"> | number
    phLevel?: FloatFilter<"WaterQualityReport"> | number
    hardness?: FloatFilter<"WaterQualityReport"> | number
    tds?: FloatFilter<"WaterQualityReport"> | number
    chloramines?: FloatFilter<"WaterQualityReport"> | number
    suflates?: FloatFilter<"WaterQualityReport"> | number
    conductivity?: FloatFilter<"WaterQualityReport"> | number
    organicCarbon?: FloatFilter<"WaterQualityReport"> | number
    trihalomethanes?: FloatFilter<"WaterQualityReport"> | number
    waterTaste?: EnumWaterTasteFilter<"WaterQualityReport"> | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFilter<"WaterQualityReport"> | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFilter<"WaterQualityReport"> | $Enums.WaterSource
    qualityPredicted?: FloatFilter<"WaterQualityReport"> | number
    deviceId?: IntFilter<"WaterQualityReport"> | number
    locationId?: IntFilter<"WaterQualityReport"> | number
    status?: EnumReportStatusFilter<"WaterQualityReport"> | $Enums.ReportStatus
    createdAt?: DateTimeFilter<"WaterQualityReport"> | Date | string
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
    volunteer?: XOR<VolunteerNullableScalarRelationFilter, VolunteerWhereInput> | null
    healthOfficial?: XOR<HealthOfficialNullableScalarRelationFilter, HealthOfficialWhereInput> | null
    communityUser?: XOR<CommunityUserNullableScalarRelationFilter, CommunityUserWhereInput> | null
  }, "id">

  export type WaterQualityReportOrderByWithAggregationInput = {
    id?: SortOrder
    communityUserId?: SortOrderInput | SortOrder
    healthOfficialId?: SortOrderInput | SortOrder
    volunteerId?: SortOrderInput | SortOrder
    userType?: SortOrder
    turbidity?: SortOrder
    phLevel?: SortOrder
    hardness?: SortOrder
    tds?: SortOrder
    chloramines?: SortOrder
    suflates?: SortOrder
    conductivity?: SortOrder
    organicCarbon?: SortOrder
    trihalomethanes?: SortOrder
    waterTaste?: SortOrder
    waterLooks?: SortOrder
    waterSource?: SortOrder
    qualityPredicted?: SortOrder
    deviceId?: SortOrder
    locationId?: SortOrder
    status?: SortOrder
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
    communityUserId?: StringNullableWithAggregatesFilter<"WaterQualityReport"> | string | null
    healthOfficialId?: StringNullableWithAggregatesFilter<"WaterQualityReport"> | string | null
    volunteerId?: StringNullableWithAggregatesFilter<"WaterQualityReport"> | string | null
    userType?: EnumRoleWithAggregatesFilter<"WaterQualityReport"> | $Enums.Role
    turbidity?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    phLevel?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    hardness?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    tds?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    chloramines?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    suflates?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    conductivity?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    organicCarbon?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    trihalomethanes?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    waterTaste?: EnumWaterTasteWithAggregatesFilter<"WaterQualityReport"> | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksWithAggregatesFilter<"WaterQualityReport"> | $Enums.WaterLooks
    waterSource?: EnumWaterSourceWithAggregatesFilter<"WaterQualityReport"> | $Enums.WaterSource
    qualityPredicted?: FloatWithAggregatesFilter<"WaterQualityReport"> | number
    deviceId?: IntWithAggregatesFilter<"WaterQualityReport"> | number
    locationId?: IntWithAggregatesFilter<"WaterQualityReport"> | number
    status?: EnumReportStatusWithAggregatesFilter<"WaterQualityReport"> | $Enums.ReportStatus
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
    updatedAt?: DateTimeFilter<"LocationCluster"> | Date | string
    locations?: LocationListRelationFilter
    alerts?: AlertListRelationFilter
  }

  export type LocationClusterOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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
    updatedAt?: DateTimeFilter<"LocationCluster"> | Date | string
    locations?: LocationListRelationFilter
    alerts?: AlertListRelationFilter
  }, "id">

  export type LocationClusterOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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
    updatedAt?: DateTimeWithAggregatesFilter<"LocationCluster"> | Date | string
  }

  export type AlertWhereInput = {
    AND?: AlertWhereInput | AlertWhereInput[]
    OR?: AlertWhereInput[]
    NOT?: AlertWhereInput | AlertWhereInput[]
    id?: IntFilter<"Alert"> | number
    message?: StringFilter<"Alert"> | string
    description?: StringFilter<"Alert"> | string
    disease?: EnumDiseaseFilter<"Alert"> | $Enums.Disease
    severity?: EnumSeverityFilter<"Alert"> | $Enums.Severity
    clusterId?: IntFilter<"Alert"> | number
    createdAt?: DateTimeFilter<"Alert"> | Date | string
    updatedAt?: DateTimeFilter<"Alert"> | Date | string
    cluster?: XOR<LocationClusterScalarRelationFilter, LocationClusterWhereInput>
  }

  export type AlertOrderByWithRelationInput = {
    id?: SortOrder
    message?: SortOrder
    description?: SortOrder
    disease?: SortOrder
    severity?: SortOrder
    clusterId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    cluster?: LocationClusterOrderByWithRelationInput
  }

  export type AlertWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: AlertWhereInput | AlertWhereInput[]
    OR?: AlertWhereInput[]
    NOT?: AlertWhereInput | AlertWhereInput[]
    message?: StringFilter<"Alert"> | string
    description?: StringFilter<"Alert"> | string
    disease?: EnumDiseaseFilter<"Alert"> | $Enums.Disease
    severity?: EnumSeverityFilter<"Alert"> | $Enums.Severity
    clusterId?: IntFilter<"Alert"> | number
    createdAt?: DateTimeFilter<"Alert"> | Date | string
    updatedAt?: DateTimeFilter<"Alert"> | Date | string
    cluster?: XOR<LocationClusterScalarRelationFilter, LocationClusterWhereInput>
  }, "id">

  export type AlertOrderByWithAggregationInput = {
    id?: SortOrder
    message?: SortOrder
    description?: SortOrder
    disease?: SortOrder
    severity?: SortOrder
    clusterId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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
    description?: StringWithAggregatesFilter<"Alert"> | string
    disease?: EnumDiseaseWithAggregatesFilter<"Alert"> | $Enums.Disease
    severity?: EnumSeverityWithAggregatesFilter<"Alert"> | $Enums.Severity
    clusterId?: IntWithAggregatesFilter<"Alert"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Alert"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Alert"> | Date | string
  }

  export type HealthOfficialCreateInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    abhaId?: string | null
    age?: number | null
    licenseNumber?: string | null
    hospitalName?: string | null
    bedsAvailable?: number | null
    specialization?: HealthOfficialCreatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: number | null
    emergencyContact?: string | null
    emergencyWardsAvailable?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutHealthOfficialsInput
    hospitalLocation?: LocationCreateNestedOneWithoutHospitalHealthOfficialsInput
    reports?: HealthReportSelfCreateNestedManyWithoutHealthOfficialInput
    tasks?: TaskCreateNestedManyWithoutHealthOfficialInput
    waterQualityReports?: WaterQualityReportCreateNestedManyWithoutHealthOfficialInput
  }

  export type HealthOfficialUncheckedCreateInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    abhaId?: string | null
    age?: number | null
    locationId: number
    licenseNumber?: string | null
    hospitalName?: string | null
    hospitalLocationId?: number | null
    bedsAvailable?: number | null
    specialization?: HealthOfficialCreatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: number | null
    emergencyContact?: string | null
    emergencyWardsAvailable?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportSelfUncheckedCreateNestedManyWithoutHealthOfficialInput
    tasks?: TaskUncheckedCreateNestedManyWithoutHealthOfficialInput
    waterQualityReports?: WaterQualityReportUncheckedCreateNestedManyWithoutHealthOfficialInput
  }

  export type HealthOfficialUpdateInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: NullableIntFieldUpdateOperationsInput | number | null
    licenseNumber?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalName?: NullableStringFieldUpdateOperationsInput | string | null
    bedsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    specialization?: HealthOfficialUpdatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    emergencyContact?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyWardsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutHealthOfficialsNestedInput
    hospitalLocation?: LocationUpdateOneWithoutHospitalHealthOfficialsNestedInput
    reports?: HealthReportSelfUpdateManyWithoutHealthOfficialNestedInput
    tasks?: TaskUpdateManyWithoutHealthOfficialNestedInput
    waterQualityReports?: WaterQualityReportUpdateManyWithoutHealthOfficialNestedInput
  }

  export type HealthOfficialUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    licenseNumber?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalName?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalLocationId?: NullableIntFieldUpdateOperationsInput | number | null
    bedsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    specialization?: HealthOfficialUpdatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    emergencyContact?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyWardsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportSelfUncheckedUpdateManyWithoutHealthOfficialNestedInput
    tasks?: TaskUncheckedUpdateManyWithoutHealthOfficialNestedInput
    waterQualityReports?: WaterQualityReportUncheckedUpdateManyWithoutHealthOfficialNestedInput
  }

  export type HealthOfficialCreateManyInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    abhaId?: string | null
    age?: number | null
    locationId: number
    licenseNumber?: string | null
    hospitalName?: string | null
    hospitalLocationId?: number | null
    bedsAvailable?: number | null
    specialization?: HealthOfficialCreatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: number | null
    emergencyContact?: string | null
    emergencyWardsAvailable?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type HealthOfficialUpdateManyMutationInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: NullableIntFieldUpdateOperationsInput | number | null
    licenseNumber?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalName?: NullableStringFieldUpdateOperationsInput | string | null
    bedsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    specialization?: HealthOfficialUpdatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    emergencyContact?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyWardsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthOfficialUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    licenseNumber?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalName?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalLocationId?: NullableIntFieldUpdateOperationsInput | number | null
    bedsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    specialization?: HealthOfficialUpdatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    emergencyContact?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyWardsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VolunteerCreateInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    activeAssignments?: number
    tasksCompleted?: number
    peopleHelped?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutVolunteersInput
    tasks?: TaskCreateNestedManyWithoutVolunteerInput
    reports?: HealthReportSelfCreateNestedManyWithoutVolunteerInput
    healthReportOthers?: HealthReportOthersCreateNestedManyWithoutReporterInput
    waterQualityReports?: WaterQualityReportCreateNestedManyWithoutVolunteerInput
  }

  export type VolunteerUncheckedCreateInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    locationId: number
    activeAssignments?: number
    tasksCompleted?: number
    peopleHelped?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    tasks?: TaskUncheckedCreateNestedManyWithoutVolunteerInput
    reports?: HealthReportSelfUncheckedCreateNestedManyWithoutVolunteerInput
    healthReportOthers?: HealthReportOthersUncheckedCreateNestedManyWithoutReporterInput
    waterQualityReports?: WaterQualityReportUncheckedCreateNestedManyWithoutVolunteerInput
  }

  export type VolunteerUpdateInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    activeAssignments?: IntFieldUpdateOperationsInput | number
    tasksCompleted?: IntFieldUpdateOperationsInput | number
    peopleHelped?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutVolunteersNestedInput
    tasks?: TaskUpdateManyWithoutVolunteerNestedInput
    reports?: HealthReportSelfUpdateManyWithoutVolunteerNestedInput
    healthReportOthers?: HealthReportOthersUpdateManyWithoutReporterNestedInput
    waterQualityReports?: WaterQualityReportUpdateManyWithoutVolunteerNestedInput
  }

  export type VolunteerUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    activeAssignments?: IntFieldUpdateOperationsInput | number
    tasksCompleted?: IntFieldUpdateOperationsInput | number
    peopleHelped?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tasks?: TaskUncheckedUpdateManyWithoutVolunteerNestedInput
    reports?: HealthReportSelfUncheckedUpdateManyWithoutVolunteerNestedInput
    healthReportOthers?: HealthReportOthersUncheckedUpdateManyWithoutReporterNestedInput
    waterQualityReports?: WaterQualityReportUncheckedUpdateManyWithoutVolunteerNestedInput
  }

  export type VolunteerCreateManyInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    locationId: number
    activeAssignments?: number
    tasksCompleted?: number
    peopleHelped?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VolunteerUpdateManyMutationInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    activeAssignments?: IntFieldUpdateOperationsInput | number
    tasksCompleted?: IntFieldUpdateOperationsInput | number
    peopleHelped?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VolunteerUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    activeAssignments?: IntFieldUpdateOperationsInput | number
    tasksCompleted?: IntFieldUpdateOperationsInput | number
    peopleHelped?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommunityUserCreateInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutCommunityUsersInput
    reports?: HealthReportSelfCreateNestedManyWithoutCommunityUserInput
    waterQualityReports?: WaterQualityReportCreateNestedManyWithoutCommunityUserInput
  }

  export type CommunityUserUncheckedCreateInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    locationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportSelfUncheckedCreateNestedManyWithoutCommunityUserInput
    waterQualityReports?: WaterQualityReportUncheckedCreateNestedManyWithoutCommunityUserInput
  }

  export type CommunityUserUpdateInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutCommunityUsersNestedInput
    reports?: HealthReportSelfUpdateManyWithoutCommunityUserNestedInput
    waterQualityReports?: WaterQualityReportUpdateManyWithoutCommunityUserNestedInput
  }

  export type CommunityUserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportSelfUncheckedUpdateManyWithoutCommunityUserNestedInput
    waterQualityReports?: WaterQualityReportUncheckedUpdateManyWithoutCommunityUserNestedInput
  }

  export type CommunityUserCreateManyInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    locationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CommunityUserUpdateManyMutationInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommunityUserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminCreateInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutAdminsInput
  }

  export type AdminUncheckedCreateInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    locationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AdminUpdateInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutAdminsNestedInput
  }

  export type AdminUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminCreateManyInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    locationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AdminUpdateManyMutationInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportSelfCreateInput = {
    userType: $Enums.Role
    symptoms?: HealthReportSelfCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    createdAt?: Date | string
    updatedAt?: Date | string
    healthOfficial?: HealthOfficialCreateNestedOneWithoutReportsInput
    volunteer?: VolunteerCreateNestedOneWithoutReportsInput
    communityUser?: CommunityUserCreateNestedOneWithoutReportsInput
  }

  export type HealthReportSelfUncheckedCreateInput = {
    id?: number
    communityUserId?: string | null
    healthOfficialId?: string | null
    volunteerId?: string | null
    userType: $Enums.Role
    symptoms?: HealthReportSelfCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type HealthReportSelfUpdateInput = {
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    symptoms?: HealthReportSelfUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    healthOfficial?: HealthOfficialUpdateOneWithoutReportsNestedInput
    volunteer?: VolunteerUpdateOneWithoutReportsNestedInput
    communityUser?: CommunityUserUpdateOneWithoutReportsNestedInput
  }

  export type HealthReportSelfUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    communityUserId?: NullableStringFieldUpdateOperationsInput | string | null
    healthOfficialId?: NullableStringFieldUpdateOperationsInput | string | null
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    symptoms?: HealthReportSelfUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportSelfCreateManyInput = {
    id?: number
    communityUserId?: string | null
    healthOfficialId?: string | null
    volunteerId?: string | null
    userType: $Enums.Role
    symptoms?: HealthReportSelfCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type HealthReportSelfUpdateManyMutationInput = {
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    symptoms?: HealthReportSelfUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportSelfUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    communityUserId?: NullableStringFieldUpdateOperationsInput | string | null
    healthOfficialId?: NullableStringFieldUpdateOperationsInput | string | null
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    symptoms?: HealthReportSelfUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportOthersCreateInput = {
    patientName: string
    patientAge: number
    patientGender: $Enums.Gender
    patientPhone: string
    symptoms?: HealthReportOthersCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    reporter: VolunteerCreateNestedOneWithoutHealthReportOthersInput
    patientLocation: LocationCreateNestedOneWithoutHealthReportOthersInput
  }

  export type HealthReportOthersUncheckedCreateInput = {
    id?: number
    reporterId: string
    patientName: string
    patientAge: number
    patientGender: $Enums.Gender
    patientPhone: string
    patientLocationId: number
    symptoms?: HealthReportOthersCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type HealthReportOthersUpdateInput = {
    patientName?: StringFieldUpdateOperationsInput | string
    patientAge?: IntFieldUpdateOperationsInput | number
    patientGender?: EnumGenderFieldUpdateOperationsInput | $Enums.Gender
    patientPhone?: StringFieldUpdateOperationsInput | string
    symptoms?: HealthReportOthersUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reporter?: VolunteerUpdateOneRequiredWithoutHealthReportOthersNestedInput
    patientLocation?: LocationUpdateOneRequiredWithoutHealthReportOthersNestedInput
  }

  export type HealthReportOthersUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    reporterId?: StringFieldUpdateOperationsInput | string
    patientName?: StringFieldUpdateOperationsInput | string
    patientAge?: IntFieldUpdateOperationsInput | number
    patientGender?: EnumGenderFieldUpdateOperationsInput | $Enums.Gender
    patientPhone?: StringFieldUpdateOperationsInput | string
    patientLocationId?: IntFieldUpdateOperationsInput | number
    symptoms?: HealthReportOthersUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportOthersCreateManyInput = {
    id?: number
    reporterId: string
    patientName: string
    patientAge: number
    patientGender: $Enums.Gender
    patientPhone: string
    patientLocationId: number
    symptoms?: HealthReportOthersCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type HealthReportOthersUpdateManyMutationInput = {
    patientName?: StringFieldUpdateOperationsInput | string
    patientAge?: IntFieldUpdateOperationsInput | number
    patientGender?: EnumGenderFieldUpdateOperationsInput | $Enums.Gender
    patientPhone?: StringFieldUpdateOperationsInput | string
    symptoms?: HealthReportOthersUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportOthersUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    reporterId?: StringFieldUpdateOperationsInput | string
    patientName?: StringFieldUpdateOperationsInput | string
    patientAge?: IntFieldUpdateOperationsInput | number
    patientGender?: EnumGenderFieldUpdateOperationsInput | $Enums.Gender
    patientPhone?: StringFieldUpdateOperationsInput | string
    patientLocationId?: IntFieldUpdateOperationsInput | number
    symptoms?: HealthReportOthersUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaskCreateInput = {
    name?: string | null
    description?: string | null
    type: $Enums.TaskType
    priority?: $Enums.TaskPriority
    dateCompleted?: Date | string | null
    status?: $Enums.TaskStatus
    volunteerRequired: number
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutTasksInput
    volunteer?: VolunteerCreateNestedOneWithoutTasksInput
    healthOfficial: HealthOfficialCreateNestedOneWithoutTasksInput
  }

  export type TaskUncheckedCreateInput = {
    id?: number
    name?: string | null
    description?: string | null
    type: $Enums.TaskType
    priority?: $Enums.TaskPriority
    dateCompleted?: Date | string | null
    status?: $Enums.TaskStatus
    locationId: number
    volunteerId?: string | null
    healthOfficialId: string
    volunteerRequired: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TaskUpdateInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumTaskTypeFieldUpdateOperationsInput | $Enums.TaskType
    priority?: EnumTaskPriorityFieldUpdateOperationsInput | $Enums.TaskPriority
    dateCompleted?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus
    volunteerRequired?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutTasksNestedInput
    volunteer?: VolunteerUpdateOneWithoutTasksNestedInput
    healthOfficial?: HealthOfficialUpdateOneRequiredWithoutTasksNestedInput
  }

  export type TaskUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumTaskTypeFieldUpdateOperationsInput | $Enums.TaskType
    priority?: EnumTaskPriorityFieldUpdateOperationsInput | $Enums.TaskPriority
    dateCompleted?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus
    locationId?: IntFieldUpdateOperationsInput | number
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    healthOfficialId?: StringFieldUpdateOperationsInput | string
    volunteerRequired?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaskCreateManyInput = {
    id?: number
    name?: string | null
    description?: string | null
    type: $Enums.TaskType
    priority?: $Enums.TaskPriority
    dateCompleted?: Date | string | null
    status?: $Enums.TaskStatus
    locationId: number
    volunteerId?: string | null
    healthOfficialId: string
    volunteerRequired: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TaskUpdateManyMutationInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumTaskTypeFieldUpdateOperationsInput | $Enums.TaskType
    priority?: EnumTaskPriorityFieldUpdateOperationsInput | $Enums.TaskPriority
    dateCompleted?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus
    volunteerRequired?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaskUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumTaskTypeFieldUpdateOperationsInput | $Enums.TaskType
    priority?: EnumTaskPriorityFieldUpdateOperationsInput | $Enums.TaskPriority
    dateCompleted?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus
    locationId?: IntFieldUpdateOperationsInput | number
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    healthOfficialId?: StringFieldUpdateOperationsInput | string
    volunteerRequired?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LocationUpdateInput = {
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUpdateManyWithoutLocationNestedInput
    cluster?: LocationClusterUpdateOneWithoutLocationsNestedInput
    healthOfficials?: HealthOfficialUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUpdateManyWithoutHospitalLocationNestedInput
    volunteers?: VolunteerUpdateManyWithoutLocationNestedInput
    communityUsers?: CommunityUserUpdateManyWithoutLocationNestedInput
    admins?: AdminUpdateManyWithoutLocationNestedInput
    tasks?: TaskUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUpdateManyWithoutPatientLocationNestedInput
  }

  export type LocationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    clusterId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUncheckedUpdateManyWithoutLocationNestedInput
    healthOfficials?: HealthOfficialUncheckedUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUncheckedUpdateManyWithoutHospitalLocationNestedInput
    volunteers?: VolunteerUncheckedUpdateManyWithoutLocationNestedInput
    communityUsers?: CommunityUserUncheckedUpdateManyWithoutLocationNestedInput
    admins?: AdminUncheckedUpdateManyWithoutLocationNestedInput
    tasks?: TaskUncheckedUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUncheckedUpdateManyWithoutPatientLocationNestedInput
  }

  export type LocationUpdateManyMutationInput = {
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LocationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    clusterId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportCreateInput = {
    userType: $Enums.Role
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: $Enums.WaterTaste
    waterLooks: $Enums.WaterLooks
    waterSource: $Enums.WaterSource
    qualityPredicted: number
    deviceId: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
    location: LocationCreateNestedOneWithoutWaterQualityReportInput
    volunteer?: VolunteerCreateNestedOneWithoutWaterQualityReportsInput
    healthOfficial?: HealthOfficialCreateNestedOneWithoutWaterQualityReportsInput
    communityUser?: CommunityUserCreateNestedOneWithoutWaterQualityReportsInput
  }

  export type WaterQualityReportUncheckedCreateInput = {
    id?: number
    communityUserId?: string | null
    healthOfficialId?: string | null
    volunteerId?: string | null
    userType: $Enums.Role
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: $Enums.WaterTaste
    waterLooks: $Enums.WaterLooks
    waterSource: $Enums.WaterSource
    qualityPredicted: number
    deviceId: number
    locationId: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
  }

  export type WaterQualityReportUpdateInput = {
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    turbidity?: FloatFieldUpdateOperationsInput | number
    phLevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    waterTaste?: EnumWaterTasteFieldUpdateOperationsInput | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFieldUpdateOperationsInput | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFieldUpdateOperationsInput | $Enums.WaterSource
    qualityPredicted?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutWaterQualityReportNestedInput
    volunteer?: VolunteerUpdateOneWithoutWaterQualityReportsNestedInput
    healthOfficial?: HealthOfficialUpdateOneWithoutWaterQualityReportsNestedInput
    communityUser?: CommunityUserUpdateOneWithoutWaterQualityReportsNestedInput
  }

  export type WaterQualityReportUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    communityUserId?: NullableStringFieldUpdateOperationsInput | string | null
    healthOfficialId?: NullableStringFieldUpdateOperationsInput | string | null
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    turbidity?: FloatFieldUpdateOperationsInput | number
    phLevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    waterTaste?: EnumWaterTasteFieldUpdateOperationsInput | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFieldUpdateOperationsInput | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFieldUpdateOperationsInput | $Enums.WaterSource
    qualityPredicted?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportCreateManyInput = {
    id?: number
    communityUserId?: string | null
    healthOfficialId?: string | null
    volunteerId?: string | null
    userType: $Enums.Role
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: $Enums.WaterTaste
    waterLooks: $Enums.WaterLooks
    waterSource: $Enums.WaterSource
    qualityPredicted: number
    deviceId: number
    locationId: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
  }

  export type WaterQualityReportUpdateManyMutationInput = {
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    turbidity?: FloatFieldUpdateOperationsInput | number
    phLevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    waterTaste?: EnumWaterTasteFieldUpdateOperationsInput | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFieldUpdateOperationsInput | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFieldUpdateOperationsInput | $Enums.WaterSource
    qualityPredicted?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    communityUserId?: NullableStringFieldUpdateOperationsInput | string | null
    healthOfficialId?: NullableStringFieldUpdateOperationsInput | string | null
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    turbidity?: FloatFieldUpdateOperationsInput | number
    phLevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    waterTaste?: EnumWaterTasteFieldUpdateOperationsInput | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFieldUpdateOperationsInput | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFieldUpdateOperationsInput | $Enums.WaterSource
    qualityPredicted?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LocationClusterCreateInput = {
    name: string
    description: string
    createdAt?: Date | string
    updatedAt?: Date | string
    locations?: LocationCreateNestedManyWithoutClusterInput
    alerts?: AlertCreateNestedManyWithoutClusterInput
  }

  export type LocationClusterUncheckedCreateInput = {
    id?: number
    name: string
    description: string
    createdAt?: Date | string
    updatedAt?: Date | string
    locations?: LocationUncheckedCreateNestedManyWithoutClusterInput
    alerts?: AlertUncheckedCreateNestedManyWithoutClusterInput
  }

  export type LocationClusterUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    locations?: LocationUpdateManyWithoutClusterNestedInput
    alerts?: AlertUpdateManyWithoutClusterNestedInput
  }

  export type LocationClusterUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    locations?: LocationUncheckedUpdateManyWithoutClusterNestedInput
    alerts?: AlertUncheckedUpdateManyWithoutClusterNestedInput
  }

  export type LocationClusterCreateManyInput = {
    id?: number
    name: string
    description: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LocationClusterUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LocationClusterUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertCreateInput = {
    message: string
    description: string
    disease: $Enums.Disease
    severity: $Enums.Severity
    createdAt?: Date | string
    updatedAt?: Date | string
    cluster: LocationClusterCreateNestedOneWithoutAlertsInput
  }

  export type AlertUncheckedCreateInput = {
    id?: number
    message: string
    description: string
    disease: $Enums.Disease
    severity: $Enums.Severity
    clusterId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AlertUpdateInput = {
    message?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    disease?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cluster?: LocationClusterUpdateOneRequiredWithoutAlertsNestedInput
  }

  export type AlertUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    message?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    disease?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
    clusterId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertCreateManyInput = {
    id?: number
    message: string
    description: string
    disease: $Enums.Disease
    severity: $Enums.Severity
    clusterId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AlertUpdateManyMutationInput = {
    message?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    disease?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    message?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    disease?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
    clusterId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type EnumSpecializationNullableListFilter<$PrismaModel = never> = {
    equals?: $Enums.Specialization[] | ListEnumSpecializationFieldRefInput<$PrismaModel> | null
    has?: $Enums.Specialization | EnumSpecializationFieldRefInput<$PrismaModel> | null
    hasEvery?: $Enums.Specialization[] | ListEnumSpecializationFieldRefInput<$PrismaModel>
    hasSome?: $Enums.Specialization[] | ListEnumSpecializationFieldRefInput<$PrismaModel>
    isEmpty?: boolean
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

  export type LocationScalarRelationFilter = {
    is?: LocationWhereInput
    isNot?: LocationWhereInput
  }

  export type LocationNullableScalarRelationFilter = {
    is?: LocationWhereInput | null
    isNot?: LocationWhereInput | null
  }

  export type HealthReportSelfListRelationFilter = {
    every?: HealthReportSelfWhereInput
    some?: HealthReportSelfWhereInput
    none?: HealthReportSelfWhereInput
  }

  export type TaskListRelationFilter = {
    every?: TaskWhereInput
    some?: TaskWhereInput
    none?: TaskWhereInput
  }

  export type WaterQualityReportListRelationFilter = {
    every?: WaterQualityReportWhereInput
    some?: WaterQualityReportWhereInput
    none?: WaterQualityReportWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type HealthReportSelfOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TaskOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WaterQualityReportOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type HealthOfficialCountOrderByAggregateInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    abhaId?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    licenseNumber?: SortOrder
    hospitalName?: SortOrder
    hospitalLocationId?: SortOrder
    bedsAvailable?: SortOrder
    specialization?: SortOrder
    doctorsAvailable?: SortOrder
    emergencyContact?: SortOrder
    emergencyWardsAvailable?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type HealthOfficialAvgOrderByAggregateInput = {
    id?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    hospitalLocationId?: SortOrder
    bedsAvailable?: SortOrder
    doctorsAvailable?: SortOrder
    emergencyWardsAvailable?: SortOrder
  }

  export type HealthOfficialMaxOrderByAggregateInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    abhaId?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    licenseNumber?: SortOrder
    hospitalName?: SortOrder
    hospitalLocationId?: SortOrder
    bedsAvailable?: SortOrder
    doctorsAvailable?: SortOrder
    emergencyContact?: SortOrder
    emergencyWardsAvailable?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type HealthOfficialMinOrderByAggregateInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    abhaId?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    licenseNumber?: SortOrder
    hospitalName?: SortOrder
    hospitalLocationId?: SortOrder
    bedsAvailable?: SortOrder
    doctorsAvailable?: SortOrder
    emergencyContact?: SortOrder
    emergencyWardsAvailable?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type HealthOfficialSumOrderByAggregateInput = {
    id?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    hospitalLocationId?: SortOrder
    bedsAvailable?: SortOrder
    doctorsAvailable?: SortOrder
    emergencyWardsAvailable?: SortOrder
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

  export type HealthReportOthersListRelationFilter = {
    every?: HealthReportOthersWhereInput
    some?: HealthReportOthersWhereInput
    none?: HealthReportOthersWhereInput
  }

  export type HealthReportOthersOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VolunteerCountOrderByAggregateInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    activeAssignments?: SortOrder
    tasksCompleted?: SortOrder
    peopleHelped?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VolunteerAvgOrderByAggregateInput = {
    id?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    activeAssignments?: SortOrder
    tasksCompleted?: SortOrder
    peopleHelped?: SortOrder
  }

  export type VolunteerMaxOrderByAggregateInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    activeAssignments?: SortOrder
    tasksCompleted?: SortOrder
    peopleHelped?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VolunteerMinOrderByAggregateInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    activeAssignments?: SortOrder
    tasksCompleted?: SortOrder
    peopleHelped?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VolunteerSumOrderByAggregateInput = {
    id?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    activeAssignments?: SortOrder
    tasksCompleted?: SortOrder
    peopleHelped?: SortOrder
  }

  export type CommunityUserCountOrderByAggregateInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CommunityUserAvgOrderByAggregateInput = {
    id?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
  }

  export type CommunityUserMaxOrderByAggregateInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CommunityUserMinOrderByAggregateInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CommunityUserSumOrderByAggregateInput = {
    id?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
  }

  export type AdminCountOrderByAggregateInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AdminAvgOrderByAggregateInput = {
    id?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
  }

  export type AdminMaxOrderByAggregateInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AdminMinOrderByAggregateInput = {
    id?: SortOrder
    cognitoId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AdminSumOrderByAggregateInput = {
    id?: SortOrder
    age?: SortOrder
    locationId?: SortOrder
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type EnumDiseaseFilter<$PrismaModel = never> = {
    equals?: $Enums.Disease | EnumDiseaseFieldRefInput<$PrismaModel>
    in?: $Enums.Disease[] | ListEnumDiseaseFieldRefInput<$PrismaModel>
    notIn?: $Enums.Disease[] | ListEnumDiseaseFieldRefInput<$PrismaModel>
    not?: NestedEnumDiseaseFilter<$PrismaModel> | $Enums.Disease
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

  export type HealthOfficialNullableScalarRelationFilter = {
    is?: HealthOfficialWhereInput | null
    isNot?: HealthOfficialWhereInput | null
  }

  export type VolunteerNullableScalarRelationFilter = {
    is?: VolunteerWhereInput | null
    isNot?: VolunteerWhereInput | null
  }

  export type CommunityUserNullableScalarRelationFilter = {
    is?: CommunityUserWhereInput | null
    isNot?: CommunityUserWhereInput | null
  }

  export type HealthReportSelfCountOrderByAggregateInput = {
    id?: SortOrder
    communityUserId?: SortOrder
    healthOfficialId?: SortOrder
    volunteerId?: SortOrder
    userType?: SortOrder
    symptoms?: SortOrder
    diseasePredicted?: SortOrder
    severity?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type HealthReportSelfAvgOrderByAggregateInput = {
    id?: SortOrder
    severity?: SortOrder
  }

  export type HealthReportSelfMaxOrderByAggregateInput = {
    id?: SortOrder
    communityUserId?: SortOrder
    healthOfficialId?: SortOrder
    volunteerId?: SortOrder
    userType?: SortOrder
    diseasePredicted?: SortOrder
    severity?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type HealthReportSelfMinOrderByAggregateInput = {
    id?: SortOrder
    communityUserId?: SortOrder
    healthOfficialId?: SortOrder
    volunteerId?: SortOrder
    userType?: SortOrder
    diseasePredicted?: SortOrder
    severity?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type HealthReportSelfSumOrderByAggregateInput = {
    id?: SortOrder
    severity?: SortOrder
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

  export type EnumGenderFilter<$PrismaModel = never> = {
    equals?: $Enums.Gender | EnumGenderFieldRefInput<$PrismaModel>
    in?: $Enums.Gender[] | ListEnumGenderFieldRefInput<$PrismaModel>
    notIn?: $Enums.Gender[] | ListEnumGenderFieldRefInput<$PrismaModel>
    not?: NestedEnumGenderFilter<$PrismaModel> | $Enums.Gender
  }

  export type EnumReportStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatus | EnumReportStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusFilter<$PrismaModel> | $Enums.ReportStatus
  }

  export type VolunteerScalarRelationFilter = {
    is?: VolunteerWhereInput
    isNot?: VolunteerWhereInput
  }

  export type HealthReportOthersCountOrderByAggregateInput = {
    id?: SortOrder
    reporterId?: SortOrder
    patientName?: SortOrder
    patientAge?: SortOrder
    patientGender?: SortOrder
    patientPhone?: SortOrder
    patientLocationId?: SortOrder
    symptoms?: SortOrder
    diseasePredicted?: SortOrder
    severity?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type HealthReportOthersAvgOrderByAggregateInput = {
    id?: SortOrder
    patientAge?: SortOrder
    patientLocationId?: SortOrder
    severity?: SortOrder
  }

  export type HealthReportOthersMaxOrderByAggregateInput = {
    id?: SortOrder
    reporterId?: SortOrder
    patientName?: SortOrder
    patientAge?: SortOrder
    patientGender?: SortOrder
    patientPhone?: SortOrder
    patientLocationId?: SortOrder
    diseasePredicted?: SortOrder
    severity?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type HealthReportOthersMinOrderByAggregateInput = {
    id?: SortOrder
    reporterId?: SortOrder
    patientName?: SortOrder
    patientAge?: SortOrder
    patientGender?: SortOrder
    patientPhone?: SortOrder
    patientLocationId?: SortOrder
    diseasePredicted?: SortOrder
    severity?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type HealthReportOthersSumOrderByAggregateInput = {
    id?: SortOrder
    patientAge?: SortOrder
    patientLocationId?: SortOrder
    severity?: SortOrder
  }

  export type EnumGenderWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Gender | EnumGenderFieldRefInput<$PrismaModel>
    in?: $Enums.Gender[] | ListEnumGenderFieldRefInput<$PrismaModel>
    notIn?: $Enums.Gender[] | ListEnumGenderFieldRefInput<$PrismaModel>
    not?: NestedEnumGenderWithAggregatesFilter<$PrismaModel> | $Enums.Gender
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumGenderFilter<$PrismaModel>
    _max?: NestedEnumGenderFilter<$PrismaModel>
  }

  export type EnumReportStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatus | EnumReportStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusWithAggregatesFilter<$PrismaModel> | $Enums.ReportStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReportStatusFilter<$PrismaModel>
    _max?: NestedEnumReportStatusFilter<$PrismaModel>
  }

  export type EnumTaskTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.TaskType | EnumTaskTypeFieldRefInput<$PrismaModel>
    in?: $Enums.TaskType[] | ListEnumTaskTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.TaskType[] | ListEnumTaskTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumTaskTypeFilter<$PrismaModel> | $Enums.TaskType
  }

  export type EnumTaskPriorityFilter<$PrismaModel = never> = {
    equals?: $Enums.TaskPriority | EnumTaskPriorityFieldRefInput<$PrismaModel>
    in?: $Enums.TaskPriority[] | ListEnumTaskPriorityFieldRefInput<$PrismaModel>
    notIn?: $Enums.TaskPriority[] | ListEnumTaskPriorityFieldRefInput<$PrismaModel>
    not?: NestedEnumTaskPriorityFilter<$PrismaModel> | $Enums.TaskPriority
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type EnumTaskStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TaskStatus | EnumTaskStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TaskStatus[] | ListEnumTaskStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TaskStatus[] | ListEnumTaskStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTaskStatusFilter<$PrismaModel> | $Enums.TaskStatus
  }

  export type HealthOfficialScalarRelationFilter = {
    is?: HealthOfficialWhereInput
    isNot?: HealthOfficialWhereInput
  }

  export type TaskCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    type?: SortOrder
    priority?: SortOrder
    dateCompleted?: SortOrder
    status?: SortOrder
    locationId?: SortOrder
    volunteerId?: SortOrder
    healthOfficialId?: SortOrder
    volunteerRequired?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TaskAvgOrderByAggregateInput = {
    id?: SortOrder
    locationId?: SortOrder
    volunteerRequired?: SortOrder
  }

  export type TaskMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    type?: SortOrder
    priority?: SortOrder
    dateCompleted?: SortOrder
    status?: SortOrder
    locationId?: SortOrder
    volunteerId?: SortOrder
    healthOfficialId?: SortOrder
    volunteerRequired?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TaskMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    type?: SortOrder
    priority?: SortOrder
    dateCompleted?: SortOrder
    status?: SortOrder
    locationId?: SortOrder
    volunteerId?: SortOrder
    healthOfficialId?: SortOrder
    volunteerRequired?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TaskSumOrderByAggregateInput = {
    id?: SortOrder
    locationId?: SortOrder
    volunteerRequired?: SortOrder
  }

  export type EnumTaskTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TaskType | EnumTaskTypeFieldRefInput<$PrismaModel>
    in?: $Enums.TaskType[] | ListEnumTaskTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.TaskType[] | ListEnumTaskTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumTaskTypeWithAggregatesFilter<$PrismaModel> | $Enums.TaskType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTaskTypeFilter<$PrismaModel>
    _max?: NestedEnumTaskTypeFilter<$PrismaModel>
  }

  export type EnumTaskPriorityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TaskPriority | EnumTaskPriorityFieldRefInput<$PrismaModel>
    in?: $Enums.TaskPriority[] | ListEnumTaskPriorityFieldRefInput<$PrismaModel>
    notIn?: $Enums.TaskPriority[] | ListEnumTaskPriorityFieldRefInput<$PrismaModel>
    not?: NestedEnumTaskPriorityWithAggregatesFilter<$PrismaModel> | $Enums.TaskPriority
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTaskPriorityFilter<$PrismaModel>
    _max?: NestedEnumTaskPriorityFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumTaskStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TaskStatus | EnumTaskStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TaskStatus[] | ListEnumTaskStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TaskStatus[] | ListEnumTaskStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTaskStatusWithAggregatesFilter<$PrismaModel> | $Enums.TaskStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTaskStatusFilter<$PrismaModel>
    _max?: NestedEnumTaskStatusFilter<$PrismaModel>
  }

  export type LocationClusterNullableScalarRelationFilter = {
    is?: LocationClusterWhereInput | null
    isNot?: LocationClusterWhereInput | null
  }

  export type HealthOfficialListRelationFilter = {
    every?: HealthOfficialWhereInput
    some?: HealthOfficialWhereInput
    none?: HealthOfficialWhereInput
  }

  export type VolunteerListRelationFilter = {
    every?: VolunteerWhereInput
    some?: VolunteerWhereInput
    none?: VolunteerWhereInput
  }

  export type CommunityUserListRelationFilter = {
    every?: CommunityUserWhereInput
    some?: CommunityUserWhereInput
    none?: CommunityUserWhereInput
  }

  export type AdminListRelationFilter = {
    every?: AdminWhereInput
    some?: AdminWhereInput
    none?: AdminWhereInput
  }

  export type HealthOfficialOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VolunteerOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CommunityUserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AdminOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LocationCountOrderByAggregateInput = {
    id?: SortOrder
    address?: SortOrder
    city?: SortOrder
    state?: SortOrder
    country?: SortOrder
    postalCode?: SortOrder
    clusterId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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
    postalCode?: SortOrder
    clusterId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LocationMinOrderByAggregateInput = {
    id?: SortOrder
    address?: SortOrder
    city?: SortOrder
    state?: SortOrder
    country?: SortOrder
    postalCode?: SortOrder
    clusterId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LocationSumOrderByAggregateInput = {
    id?: SortOrder
    clusterId?: SortOrder
  }

  export type EnumWaterTasteFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterTaste | EnumWaterTasteFieldRefInput<$PrismaModel>
    in?: $Enums.WaterTaste[] | ListEnumWaterTasteFieldRefInput<$PrismaModel>
    notIn?: $Enums.WaterTaste[] | ListEnumWaterTasteFieldRefInput<$PrismaModel>
    not?: NestedEnumWaterTasteFilter<$PrismaModel> | $Enums.WaterTaste
  }

  export type EnumWaterLooksFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterLooks | EnumWaterLooksFieldRefInput<$PrismaModel>
    in?: $Enums.WaterLooks[] | ListEnumWaterLooksFieldRefInput<$PrismaModel>
    notIn?: $Enums.WaterLooks[] | ListEnumWaterLooksFieldRefInput<$PrismaModel>
    not?: NestedEnumWaterLooksFilter<$PrismaModel> | $Enums.WaterLooks
  }

  export type EnumWaterSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterSource | EnumWaterSourceFieldRefInput<$PrismaModel>
    in?: $Enums.WaterSource[] | ListEnumWaterSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.WaterSource[] | ListEnumWaterSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumWaterSourceFilter<$PrismaModel> | $Enums.WaterSource
  }

  export type WaterQualityReportCountOrderByAggregateInput = {
    id?: SortOrder
    communityUserId?: SortOrder
    healthOfficialId?: SortOrder
    volunteerId?: SortOrder
    userType?: SortOrder
    turbidity?: SortOrder
    phLevel?: SortOrder
    hardness?: SortOrder
    tds?: SortOrder
    chloramines?: SortOrder
    suflates?: SortOrder
    conductivity?: SortOrder
    organicCarbon?: SortOrder
    trihalomethanes?: SortOrder
    waterTaste?: SortOrder
    waterLooks?: SortOrder
    waterSource?: SortOrder
    qualityPredicted?: SortOrder
    deviceId?: SortOrder
    locationId?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type WaterQualityReportAvgOrderByAggregateInput = {
    id?: SortOrder
    turbidity?: SortOrder
    phLevel?: SortOrder
    hardness?: SortOrder
    tds?: SortOrder
    chloramines?: SortOrder
    suflates?: SortOrder
    conductivity?: SortOrder
    organicCarbon?: SortOrder
    trihalomethanes?: SortOrder
    qualityPredicted?: SortOrder
    deviceId?: SortOrder
    locationId?: SortOrder
  }

  export type WaterQualityReportMaxOrderByAggregateInput = {
    id?: SortOrder
    communityUserId?: SortOrder
    healthOfficialId?: SortOrder
    volunteerId?: SortOrder
    userType?: SortOrder
    turbidity?: SortOrder
    phLevel?: SortOrder
    hardness?: SortOrder
    tds?: SortOrder
    chloramines?: SortOrder
    suflates?: SortOrder
    conductivity?: SortOrder
    organicCarbon?: SortOrder
    trihalomethanes?: SortOrder
    waterTaste?: SortOrder
    waterLooks?: SortOrder
    waterSource?: SortOrder
    qualityPredicted?: SortOrder
    deviceId?: SortOrder
    locationId?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type WaterQualityReportMinOrderByAggregateInput = {
    id?: SortOrder
    communityUserId?: SortOrder
    healthOfficialId?: SortOrder
    volunteerId?: SortOrder
    userType?: SortOrder
    turbidity?: SortOrder
    phLevel?: SortOrder
    hardness?: SortOrder
    tds?: SortOrder
    chloramines?: SortOrder
    suflates?: SortOrder
    conductivity?: SortOrder
    organicCarbon?: SortOrder
    trihalomethanes?: SortOrder
    waterTaste?: SortOrder
    waterLooks?: SortOrder
    waterSource?: SortOrder
    qualityPredicted?: SortOrder
    deviceId?: SortOrder
    locationId?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type WaterQualityReportSumOrderByAggregateInput = {
    id?: SortOrder
    turbidity?: SortOrder
    phLevel?: SortOrder
    hardness?: SortOrder
    tds?: SortOrder
    chloramines?: SortOrder
    suflates?: SortOrder
    conductivity?: SortOrder
    organicCarbon?: SortOrder
    trihalomethanes?: SortOrder
    qualityPredicted?: SortOrder
    deviceId?: SortOrder
    locationId?: SortOrder
  }

  export type EnumWaterTasteWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterTaste | EnumWaterTasteFieldRefInput<$PrismaModel>
    in?: $Enums.WaterTaste[] | ListEnumWaterTasteFieldRefInput<$PrismaModel>
    notIn?: $Enums.WaterTaste[] | ListEnumWaterTasteFieldRefInput<$PrismaModel>
    not?: NestedEnumWaterTasteWithAggregatesFilter<$PrismaModel> | $Enums.WaterTaste
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWaterTasteFilter<$PrismaModel>
    _max?: NestedEnumWaterTasteFilter<$PrismaModel>
  }

  export type EnumWaterLooksWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterLooks | EnumWaterLooksFieldRefInput<$PrismaModel>
    in?: $Enums.WaterLooks[] | ListEnumWaterLooksFieldRefInput<$PrismaModel>
    notIn?: $Enums.WaterLooks[] | ListEnumWaterLooksFieldRefInput<$PrismaModel>
    not?: NestedEnumWaterLooksWithAggregatesFilter<$PrismaModel> | $Enums.WaterLooks
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWaterLooksFilter<$PrismaModel>
    _max?: NestedEnumWaterLooksFilter<$PrismaModel>
  }

  export type EnumWaterSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterSource | EnumWaterSourceFieldRefInput<$PrismaModel>
    in?: $Enums.WaterSource[] | ListEnumWaterSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.WaterSource[] | ListEnumWaterSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumWaterSourceWithAggregatesFilter<$PrismaModel> | $Enums.WaterSource
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWaterSourceFilter<$PrismaModel>
    _max?: NestedEnumWaterSourceFilter<$PrismaModel>
  }

  export type LocationListRelationFilter = {
    every?: LocationWhereInput
    some?: LocationWhereInput
    none?: LocationWhereInput
  }

  export type AlertListRelationFilter = {
    every?: AlertWhereInput
    some?: AlertWhereInput
    none?: AlertWhereInput
  }

  export type LocationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AlertOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LocationClusterCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LocationClusterAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type LocationClusterMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LocationClusterMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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
    description?: SortOrder
    disease?: SortOrder
    severity?: SortOrder
    clusterId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AlertAvgOrderByAggregateInput = {
    id?: SortOrder
    clusterId?: SortOrder
  }

  export type AlertMaxOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    description?: SortOrder
    disease?: SortOrder
    severity?: SortOrder
    clusterId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AlertMinOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    description?: SortOrder
    disease?: SortOrder
    severity?: SortOrder
    clusterId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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

  export type HealthOfficialCreatespecializationInput = {
    set: $Enums.Specialization[]
  }

  export type LocationCreateNestedOneWithoutHealthOfficialsInput = {
    connect?: LocationWhereUniqueInput
  }

  export type LocationCreateNestedOneWithoutHospitalHealthOfficialsInput = {
    connect?: LocationWhereUniqueInput
  }

  export type HealthReportSelfCreateNestedManyWithoutHealthOfficialInput = {
    create?: XOR<HealthReportSelfCreateWithoutHealthOfficialInput, HealthReportSelfUncheckedCreateWithoutHealthOfficialInput> | HealthReportSelfCreateWithoutHealthOfficialInput[] | HealthReportSelfUncheckedCreateWithoutHealthOfficialInput[]
    connectOrCreate?: HealthReportSelfCreateOrConnectWithoutHealthOfficialInput | HealthReportSelfCreateOrConnectWithoutHealthOfficialInput[]
    createMany?: HealthReportSelfCreateManyHealthOfficialInputEnvelope
    connect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
  }

  export type TaskCreateNestedManyWithoutHealthOfficialInput = {
    create?: XOR<TaskCreateWithoutHealthOfficialInput, TaskUncheckedCreateWithoutHealthOfficialInput> | TaskCreateWithoutHealthOfficialInput[] | TaskUncheckedCreateWithoutHealthOfficialInput[]
    connectOrCreate?: TaskCreateOrConnectWithoutHealthOfficialInput | TaskCreateOrConnectWithoutHealthOfficialInput[]
    createMany?: TaskCreateManyHealthOfficialInputEnvelope
    connect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
  }

  export type WaterQualityReportCreateNestedManyWithoutHealthOfficialInput = {
    create?: XOR<WaterQualityReportCreateWithoutHealthOfficialInput, WaterQualityReportUncheckedCreateWithoutHealthOfficialInput> | WaterQualityReportCreateWithoutHealthOfficialInput[] | WaterQualityReportUncheckedCreateWithoutHealthOfficialInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutHealthOfficialInput | WaterQualityReportCreateOrConnectWithoutHealthOfficialInput[]
    createMany?: WaterQualityReportCreateManyHealthOfficialInputEnvelope
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
  }

  export type HealthReportSelfUncheckedCreateNestedManyWithoutHealthOfficialInput = {
    create?: XOR<HealthReportSelfCreateWithoutHealthOfficialInput, HealthReportSelfUncheckedCreateWithoutHealthOfficialInput> | HealthReportSelfCreateWithoutHealthOfficialInput[] | HealthReportSelfUncheckedCreateWithoutHealthOfficialInput[]
    connectOrCreate?: HealthReportSelfCreateOrConnectWithoutHealthOfficialInput | HealthReportSelfCreateOrConnectWithoutHealthOfficialInput[]
    createMany?: HealthReportSelfCreateManyHealthOfficialInputEnvelope
    connect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
  }

  export type TaskUncheckedCreateNestedManyWithoutHealthOfficialInput = {
    create?: XOR<TaskCreateWithoutHealthOfficialInput, TaskUncheckedCreateWithoutHealthOfficialInput> | TaskCreateWithoutHealthOfficialInput[] | TaskUncheckedCreateWithoutHealthOfficialInput[]
    connectOrCreate?: TaskCreateOrConnectWithoutHealthOfficialInput | TaskCreateOrConnectWithoutHealthOfficialInput[]
    createMany?: TaskCreateManyHealthOfficialInputEnvelope
    connect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
  }

  export type WaterQualityReportUncheckedCreateNestedManyWithoutHealthOfficialInput = {
    create?: XOR<WaterQualityReportCreateWithoutHealthOfficialInput, WaterQualityReportUncheckedCreateWithoutHealthOfficialInput> | WaterQualityReportCreateWithoutHealthOfficialInput[] | WaterQualityReportUncheckedCreateWithoutHealthOfficialInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutHealthOfficialInput | WaterQualityReportCreateOrConnectWithoutHealthOfficialInput[]
    createMany?: WaterQualityReportCreateManyHealthOfficialInputEnvelope
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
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

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type HealthOfficialUpdatespecializationInput = {
    set?: $Enums.Specialization[]
    push?: $Enums.Specialization | $Enums.Specialization[]
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type LocationUpdateOneRequiredWithoutHealthOfficialsNestedInput = {
    connect?: LocationWhereUniqueInput
    update?: XOR<XOR<LocationUpdateToOneWithWhereWithoutHealthOfficialsInput, LocationUpdateWithoutHealthOfficialsInput>, LocationUncheckedUpdateWithoutHealthOfficialsInput>
  }

  export type LocationUpdateOneWithoutHospitalHealthOfficialsNestedInput = {
    disconnect?: LocationWhereInput | boolean
    delete?: LocationWhereInput | boolean
    connect?: LocationWhereUniqueInput
    update?: XOR<XOR<LocationUpdateToOneWithWhereWithoutHospitalHealthOfficialsInput, LocationUpdateWithoutHospitalHealthOfficialsInput>, LocationUncheckedUpdateWithoutHospitalHealthOfficialsInput>
  }

  export type HealthReportSelfUpdateManyWithoutHealthOfficialNestedInput = {
    create?: XOR<HealthReportSelfCreateWithoutHealthOfficialInput, HealthReportSelfUncheckedCreateWithoutHealthOfficialInput> | HealthReportSelfCreateWithoutHealthOfficialInput[] | HealthReportSelfUncheckedCreateWithoutHealthOfficialInput[]
    connectOrCreate?: HealthReportSelfCreateOrConnectWithoutHealthOfficialInput | HealthReportSelfCreateOrConnectWithoutHealthOfficialInput[]
    upsert?: HealthReportSelfUpsertWithWhereUniqueWithoutHealthOfficialInput | HealthReportSelfUpsertWithWhereUniqueWithoutHealthOfficialInput[]
    createMany?: HealthReportSelfCreateManyHealthOfficialInputEnvelope
    set?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    disconnect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    delete?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    connect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    update?: HealthReportSelfUpdateWithWhereUniqueWithoutHealthOfficialInput | HealthReportSelfUpdateWithWhereUniqueWithoutHealthOfficialInput[]
    updateMany?: HealthReportSelfUpdateManyWithWhereWithoutHealthOfficialInput | HealthReportSelfUpdateManyWithWhereWithoutHealthOfficialInput[]
    deleteMany?: HealthReportSelfScalarWhereInput | HealthReportSelfScalarWhereInput[]
  }

  export type TaskUpdateManyWithoutHealthOfficialNestedInput = {
    create?: XOR<TaskCreateWithoutHealthOfficialInput, TaskUncheckedCreateWithoutHealthOfficialInput> | TaskCreateWithoutHealthOfficialInput[] | TaskUncheckedCreateWithoutHealthOfficialInput[]
    connectOrCreate?: TaskCreateOrConnectWithoutHealthOfficialInput | TaskCreateOrConnectWithoutHealthOfficialInput[]
    upsert?: TaskUpsertWithWhereUniqueWithoutHealthOfficialInput | TaskUpsertWithWhereUniqueWithoutHealthOfficialInput[]
    createMany?: TaskCreateManyHealthOfficialInputEnvelope
    set?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    disconnect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    delete?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    connect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    update?: TaskUpdateWithWhereUniqueWithoutHealthOfficialInput | TaskUpdateWithWhereUniqueWithoutHealthOfficialInput[]
    updateMany?: TaskUpdateManyWithWhereWithoutHealthOfficialInput | TaskUpdateManyWithWhereWithoutHealthOfficialInput[]
    deleteMany?: TaskScalarWhereInput | TaskScalarWhereInput[]
  }

  export type WaterQualityReportUpdateManyWithoutHealthOfficialNestedInput = {
    create?: XOR<WaterQualityReportCreateWithoutHealthOfficialInput, WaterQualityReportUncheckedCreateWithoutHealthOfficialInput> | WaterQualityReportCreateWithoutHealthOfficialInput[] | WaterQualityReportUncheckedCreateWithoutHealthOfficialInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutHealthOfficialInput | WaterQualityReportCreateOrConnectWithoutHealthOfficialInput[]
    upsert?: WaterQualityReportUpsertWithWhereUniqueWithoutHealthOfficialInput | WaterQualityReportUpsertWithWhereUniqueWithoutHealthOfficialInput[]
    createMany?: WaterQualityReportCreateManyHealthOfficialInputEnvelope
    set?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    disconnect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    delete?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    update?: WaterQualityReportUpdateWithWhereUniqueWithoutHealthOfficialInput | WaterQualityReportUpdateWithWhereUniqueWithoutHealthOfficialInput[]
    updateMany?: WaterQualityReportUpdateManyWithWhereWithoutHealthOfficialInput | WaterQualityReportUpdateManyWithWhereWithoutHealthOfficialInput[]
    deleteMany?: WaterQualityReportScalarWhereInput | WaterQualityReportScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type HealthReportSelfUncheckedUpdateManyWithoutHealthOfficialNestedInput = {
    create?: XOR<HealthReportSelfCreateWithoutHealthOfficialInput, HealthReportSelfUncheckedCreateWithoutHealthOfficialInput> | HealthReportSelfCreateWithoutHealthOfficialInput[] | HealthReportSelfUncheckedCreateWithoutHealthOfficialInput[]
    connectOrCreate?: HealthReportSelfCreateOrConnectWithoutHealthOfficialInput | HealthReportSelfCreateOrConnectWithoutHealthOfficialInput[]
    upsert?: HealthReportSelfUpsertWithWhereUniqueWithoutHealthOfficialInput | HealthReportSelfUpsertWithWhereUniqueWithoutHealthOfficialInput[]
    createMany?: HealthReportSelfCreateManyHealthOfficialInputEnvelope
    set?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    disconnect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    delete?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    connect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    update?: HealthReportSelfUpdateWithWhereUniqueWithoutHealthOfficialInput | HealthReportSelfUpdateWithWhereUniqueWithoutHealthOfficialInput[]
    updateMany?: HealthReportSelfUpdateManyWithWhereWithoutHealthOfficialInput | HealthReportSelfUpdateManyWithWhereWithoutHealthOfficialInput[]
    deleteMany?: HealthReportSelfScalarWhereInput | HealthReportSelfScalarWhereInput[]
  }

  export type TaskUncheckedUpdateManyWithoutHealthOfficialNestedInput = {
    create?: XOR<TaskCreateWithoutHealthOfficialInput, TaskUncheckedCreateWithoutHealthOfficialInput> | TaskCreateWithoutHealthOfficialInput[] | TaskUncheckedCreateWithoutHealthOfficialInput[]
    connectOrCreate?: TaskCreateOrConnectWithoutHealthOfficialInput | TaskCreateOrConnectWithoutHealthOfficialInput[]
    upsert?: TaskUpsertWithWhereUniqueWithoutHealthOfficialInput | TaskUpsertWithWhereUniqueWithoutHealthOfficialInput[]
    createMany?: TaskCreateManyHealthOfficialInputEnvelope
    set?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    disconnect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    delete?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    connect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    update?: TaskUpdateWithWhereUniqueWithoutHealthOfficialInput | TaskUpdateWithWhereUniqueWithoutHealthOfficialInput[]
    updateMany?: TaskUpdateManyWithWhereWithoutHealthOfficialInput | TaskUpdateManyWithWhereWithoutHealthOfficialInput[]
    deleteMany?: TaskScalarWhereInput | TaskScalarWhereInput[]
  }

  export type WaterQualityReportUncheckedUpdateManyWithoutHealthOfficialNestedInput = {
    create?: XOR<WaterQualityReportCreateWithoutHealthOfficialInput, WaterQualityReportUncheckedCreateWithoutHealthOfficialInput> | WaterQualityReportCreateWithoutHealthOfficialInput[] | WaterQualityReportUncheckedCreateWithoutHealthOfficialInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutHealthOfficialInput | WaterQualityReportCreateOrConnectWithoutHealthOfficialInput[]
    upsert?: WaterQualityReportUpsertWithWhereUniqueWithoutHealthOfficialInput | WaterQualityReportUpsertWithWhereUniqueWithoutHealthOfficialInput[]
    createMany?: WaterQualityReportCreateManyHealthOfficialInputEnvelope
    set?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    disconnect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    delete?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    update?: WaterQualityReportUpdateWithWhereUniqueWithoutHealthOfficialInput | WaterQualityReportUpdateWithWhereUniqueWithoutHealthOfficialInput[]
    updateMany?: WaterQualityReportUpdateManyWithWhereWithoutHealthOfficialInput | WaterQualityReportUpdateManyWithWhereWithoutHealthOfficialInput[]
    deleteMany?: WaterQualityReportScalarWhereInput | WaterQualityReportScalarWhereInput[]
  }

  export type LocationCreateNestedOneWithoutVolunteersInput = {
    connect?: LocationWhereUniqueInput
  }

  export type TaskCreateNestedManyWithoutVolunteerInput = {
    create?: XOR<TaskCreateWithoutVolunteerInput, TaskUncheckedCreateWithoutVolunteerInput> | TaskCreateWithoutVolunteerInput[] | TaskUncheckedCreateWithoutVolunteerInput[]
    connectOrCreate?: TaskCreateOrConnectWithoutVolunteerInput | TaskCreateOrConnectWithoutVolunteerInput[]
    createMany?: TaskCreateManyVolunteerInputEnvelope
    connect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
  }

  export type HealthReportSelfCreateNestedManyWithoutVolunteerInput = {
    create?: XOR<HealthReportSelfCreateWithoutVolunteerInput, HealthReportSelfUncheckedCreateWithoutVolunteerInput> | HealthReportSelfCreateWithoutVolunteerInput[] | HealthReportSelfUncheckedCreateWithoutVolunteerInput[]
    connectOrCreate?: HealthReportSelfCreateOrConnectWithoutVolunteerInput | HealthReportSelfCreateOrConnectWithoutVolunteerInput[]
    createMany?: HealthReportSelfCreateManyVolunteerInputEnvelope
    connect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
  }

  export type HealthReportOthersCreateNestedManyWithoutReporterInput = {
    create?: XOR<HealthReportOthersCreateWithoutReporterInput, HealthReportOthersUncheckedCreateWithoutReporterInput> | HealthReportOthersCreateWithoutReporterInput[] | HealthReportOthersUncheckedCreateWithoutReporterInput[]
    connectOrCreate?: HealthReportOthersCreateOrConnectWithoutReporterInput | HealthReportOthersCreateOrConnectWithoutReporterInput[]
    createMany?: HealthReportOthersCreateManyReporterInputEnvelope
    connect?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
  }

  export type WaterQualityReportCreateNestedManyWithoutVolunteerInput = {
    create?: XOR<WaterQualityReportCreateWithoutVolunteerInput, WaterQualityReportUncheckedCreateWithoutVolunteerInput> | WaterQualityReportCreateWithoutVolunteerInput[] | WaterQualityReportUncheckedCreateWithoutVolunteerInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutVolunteerInput | WaterQualityReportCreateOrConnectWithoutVolunteerInput[]
    createMany?: WaterQualityReportCreateManyVolunteerInputEnvelope
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
  }

  export type TaskUncheckedCreateNestedManyWithoutVolunteerInput = {
    create?: XOR<TaskCreateWithoutVolunteerInput, TaskUncheckedCreateWithoutVolunteerInput> | TaskCreateWithoutVolunteerInput[] | TaskUncheckedCreateWithoutVolunteerInput[]
    connectOrCreate?: TaskCreateOrConnectWithoutVolunteerInput | TaskCreateOrConnectWithoutVolunteerInput[]
    createMany?: TaskCreateManyVolunteerInputEnvelope
    connect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
  }

  export type HealthReportSelfUncheckedCreateNestedManyWithoutVolunteerInput = {
    create?: XOR<HealthReportSelfCreateWithoutVolunteerInput, HealthReportSelfUncheckedCreateWithoutVolunteerInput> | HealthReportSelfCreateWithoutVolunteerInput[] | HealthReportSelfUncheckedCreateWithoutVolunteerInput[]
    connectOrCreate?: HealthReportSelfCreateOrConnectWithoutVolunteerInput | HealthReportSelfCreateOrConnectWithoutVolunteerInput[]
    createMany?: HealthReportSelfCreateManyVolunteerInputEnvelope
    connect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
  }

  export type HealthReportOthersUncheckedCreateNestedManyWithoutReporterInput = {
    create?: XOR<HealthReportOthersCreateWithoutReporterInput, HealthReportOthersUncheckedCreateWithoutReporterInput> | HealthReportOthersCreateWithoutReporterInput[] | HealthReportOthersUncheckedCreateWithoutReporterInput[]
    connectOrCreate?: HealthReportOthersCreateOrConnectWithoutReporterInput | HealthReportOthersCreateOrConnectWithoutReporterInput[]
    createMany?: HealthReportOthersCreateManyReporterInputEnvelope
    connect?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
  }

  export type WaterQualityReportUncheckedCreateNestedManyWithoutVolunteerInput = {
    create?: XOR<WaterQualityReportCreateWithoutVolunteerInput, WaterQualityReportUncheckedCreateWithoutVolunteerInput> | WaterQualityReportCreateWithoutVolunteerInput[] | WaterQualityReportUncheckedCreateWithoutVolunteerInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutVolunteerInput | WaterQualityReportCreateOrConnectWithoutVolunteerInput[]
    createMany?: WaterQualityReportCreateManyVolunteerInputEnvelope
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
  }

  export type LocationUpdateOneRequiredWithoutVolunteersNestedInput = {
    connect?: LocationWhereUniqueInput
    update?: XOR<XOR<LocationUpdateToOneWithWhereWithoutVolunteersInput, LocationUpdateWithoutVolunteersInput>, LocationUncheckedUpdateWithoutVolunteersInput>
  }

  export type TaskUpdateManyWithoutVolunteerNestedInput = {
    create?: XOR<TaskCreateWithoutVolunteerInput, TaskUncheckedCreateWithoutVolunteerInput> | TaskCreateWithoutVolunteerInput[] | TaskUncheckedCreateWithoutVolunteerInput[]
    connectOrCreate?: TaskCreateOrConnectWithoutVolunteerInput | TaskCreateOrConnectWithoutVolunteerInput[]
    upsert?: TaskUpsertWithWhereUniqueWithoutVolunteerInput | TaskUpsertWithWhereUniqueWithoutVolunteerInput[]
    createMany?: TaskCreateManyVolunteerInputEnvelope
    set?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    disconnect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    delete?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    connect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    update?: TaskUpdateWithWhereUniqueWithoutVolunteerInput | TaskUpdateWithWhereUniqueWithoutVolunteerInput[]
    updateMany?: TaskUpdateManyWithWhereWithoutVolunteerInput | TaskUpdateManyWithWhereWithoutVolunteerInput[]
    deleteMany?: TaskScalarWhereInput | TaskScalarWhereInput[]
  }

  export type HealthReportSelfUpdateManyWithoutVolunteerNestedInput = {
    create?: XOR<HealthReportSelfCreateWithoutVolunteerInput, HealthReportSelfUncheckedCreateWithoutVolunteerInput> | HealthReportSelfCreateWithoutVolunteerInput[] | HealthReportSelfUncheckedCreateWithoutVolunteerInput[]
    connectOrCreate?: HealthReportSelfCreateOrConnectWithoutVolunteerInput | HealthReportSelfCreateOrConnectWithoutVolunteerInput[]
    upsert?: HealthReportSelfUpsertWithWhereUniqueWithoutVolunteerInput | HealthReportSelfUpsertWithWhereUniqueWithoutVolunteerInput[]
    createMany?: HealthReportSelfCreateManyVolunteerInputEnvelope
    set?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    disconnect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    delete?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    connect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    update?: HealthReportSelfUpdateWithWhereUniqueWithoutVolunteerInput | HealthReportSelfUpdateWithWhereUniqueWithoutVolunteerInput[]
    updateMany?: HealthReportSelfUpdateManyWithWhereWithoutVolunteerInput | HealthReportSelfUpdateManyWithWhereWithoutVolunteerInput[]
    deleteMany?: HealthReportSelfScalarWhereInput | HealthReportSelfScalarWhereInput[]
  }

  export type HealthReportOthersUpdateManyWithoutReporterNestedInput = {
    create?: XOR<HealthReportOthersCreateWithoutReporterInput, HealthReportOthersUncheckedCreateWithoutReporterInput> | HealthReportOthersCreateWithoutReporterInput[] | HealthReportOthersUncheckedCreateWithoutReporterInput[]
    connectOrCreate?: HealthReportOthersCreateOrConnectWithoutReporterInput | HealthReportOthersCreateOrConnectWithoutReporterInput[]
    upsert?: HealthReportOthersUpsertWithWhereUniqueWithoutReporterInput | HealthReportOthersUpsertWithWhereUniqueWithoutReporterInput[]
    createMany?: HealthReportOthersCreateManyReporterInputEnvelope
    set?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
    disconnect?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
    delete?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
    connect?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
    update?: HealthReportOthersUpdateWithWhereUniqueWithoutReporterInput | HealthReportOthersUpdateWithWhereUniqueWithoutReporterInput[]
    updateMany?: HealthReportOthersUpdateManyWithWhereWithoutReporterInput | HealthReportOthersUpdateManyWithWhereWithoutReporterInput[]
    deleteMany?: HealthReportOthersScalarWhereInput | HealthReportOthersScalarWhereInput[]
  }

  export type WaterQualityReportUpdateManyWithoutVolunteerNestedInput = {
    create?: XOR<WaterQualityReportCreateWithoutVolunteerInput, WaterQualityReportUncheckedCreateWithoutVolunteerInput> | WaterQualityReportCreateWithoutVolunteerInput[] | WaterQualityReportUncheckedCreateWithoutVolunteerInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutVolunteerInput | WaterQualityReportCreateOrConnectWithoutVolunteerInput[]
    upsert?: WaterQualityReportUpsertWithWhereUniqueWithoutVolunteerInput | WaterQualityReportUpsertWithWhereUniqueWithoutVolunteerInput[]
    createMany?: WaterQualityReportCreateManyVolunteerInputEnvelope
    set?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    disconnect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    delete?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    update?: WaterQualityReportUpdateWithWhereUniqueWithoutVolunteerInput | WaterQualityReportUpdateWithWhereUniqueWithoutVolunteerInput[]
    updateMany?: WaterQualityReportUpdateManyWithWhereWithoutVolunteerInput | WaterQualityReportUpdateManyWithWhereWithoutVolunteerInput[]
    deleteMany?: WaterQualityReportScalarWhereInput | WaterQualityReportScalarWhereInput[]
  }

  export type TaskUncheckedUpdateManyWithoutVolunteerNestedInput = {
    create?: XOR<TaskCreateWithoutVolunteerInput, TaskUncheckedCreateWithoutVolunteerInput> | TaskCreateWithoutVolunteerInput[] | TaskUncheckedCreateWithoutVolunteerInput[]
    connectOrCreate?: TaskCreateOrConnectWithoutVolunteerInput | TaskCreateOrConnectWithoutVolunteerInput[]
    upsert?: TaskUpsertWithWhereUniqueWithoutVolunteerInput | TaskUpsertWithWhereUniqueWithoutVolunteerInput[]
    createMany?: TaskCreateManyVolunteerInputEnvelope
    set?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    disconnect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    delete?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    connect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    update?: TaskUpdateWithWhereUniqueWithoutVolunteerInput | TaskUpdateWithWhereUniqueWithoutVolunteerInput[]
    updateMany?: TaskUpdateManyWithWhereWithoutVolunteerInput | TaskUpdateManyWithWhereWithoutVolunteerInput[]
    deleteMany?: TaskScalarWhereInput | TaskScalarWhereInput[]
  }

  export type HealthReportSelfUncheckedUpdateManyWithoutVolunteerNestedInput = {
    create?: XOR<HealthReportSelfCreateWithoutVolunteerInput, HealthReportSelfUncheckedCreateWithoutVolunteerInput> | HealthReportSelfCreateWithoutVolunteerInput[] | HealthReportSelfUncheckedCreateWithoutVolunteerInput[]
    connectOrCreate?: HealthReportSelfCreateOrConnectWithoutVolunteerInput | HealthReportSelfCreateOrConnectWithoutVolunteerInput[]
    upsert?: HealthReportSelfUpsertWithWhereUniqueWithoutVolunteerInput | HealthReportSelfUpsertWithWhereUniqueWithoutVolunteerInput[]
    createMany?: HealthReportSelfCreateManyVolunteerInputEnvelope
    set?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    disconnect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    delete?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    connect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    update?: HealthReportSelfUpdateWithWhereUniqueWithoutVolunteerInput | HealthReportSelfUpdateWithWhereUniqueWithoutVolunteerInput[]
    updateMany?: HealthReportSelfUpdateManyWithWhereWithoutVolunteerInput | HealthReportSelfUpdateManyWithWhereWithoutVolunteerInput[]
    deleteMany?: HealthReportSelfScalarWhereInput | HealthReportSelfScalarWhereInput[]
  }

  export type HealthReportOthersUncheckedUpdateManyWithoutReporterNestedInput = {
    create?: XOR<HealthReportOthersCreateWithoutReporterInput, HealthReportOthersUncheckedCreateWithoutReporterInput> | HealthReportOthersCreateWithoutReporterInput[] | HealthReportOthersUncheckedCreateWithoutReporterInput[]
    connectOrCreate?: HealthReportOthersCreateOrConnectWithoutReporterInput | HealthReportOthersCreateOrConnectWithoutReporterInput[]
    upsert?: HealthReportOthersUpsertWithWhereUniqueWithoutReporterInput | HealthReportOthersUpsertWithWhereUniqueWithoutReporterInput[]
    createMany?: HealthReportOthersCreateManyReporterInputEnvelope
    set?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
    disconnect?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
    delete?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
    connect?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
    update?: HealthReportOthersUpdateWithWhereUniqueWithoutReporterInput | HealthReportOthersUpdateWithWhereUniqueWithoutReporterInput[]
    updateMany?: HealthReportOthersUpdateManyWithWhereWithoutReporterInput | HealthReportOthersUpdateManyWithWhereWithoutReporterInput[]
    deleteMany?: HealthReportOthersScalarWhereInput | HealthReportOthersScalarWhereInput[]
  }

  export type WaterQualityReportUncheckedUpdateManyWithoutVolunteerNestedInput = {
    create?: XOR<WaterQualityReportCreateWithoutVolunteerInput, WaterQualityReportUncheckedCreateWithoutVolunteerInput> | WaterQualityReportCreateWithoutVolunteerInput[] | WaterQualityReportUncheckedCreateWithoutVolunteerInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutVolunteerInput | WaterQualityReportCreateOrConnectWithoutVolunteerInput[]
    upsert?: WaterQualityReportUpsertWithWhereUniqueWithoutVolunteerInput | WaterQualityReportUpsertWithWhereUniqueWithoutVolunteerInput[]
    createMany?: WaterQualityReportCreateManyVolunteerInputEnvelope
    set?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    disconnect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    delete?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    update?: WaterQualityReportUpdateWithWhereUniqueWithoutVolunteerInput | WaterQualityReportUpdateWithWhereUniqueWithoutVolunteerInput[]
    updateMany?: WaterQualityReportUpdateManyWithWhereWithoutVolunteerInput | WaterQualityReportUpdateManyWithWhereWithoutVolunteerInput[]
    deleteMany?: WaterQualityReportScalarWhereInput | WaterQualityReportScalarWhereInput[]
  }

  export type LocationCreateNestedOneWithoutCommunityUsersInput = {
    connect?: LocationWhereUniqueInput
  }

  export type HealthReportSelfCreateNestedManyWithoutCommunityUserInput = {
    create?: XOR<HealthReportSelfCreateWithoutCommunityUserInput, HealthReportSelfUncheckedCreateWithoutCommunityUserInput> | HealthReportSelfCreateWithoutCommunityUserInput[] | HealthReportSelfUncheckedCreateWithoutCommunityUserInput[]
    connectOrCreate?: HealthReportSelfCreateOrConnectWithoutCommunityUserInput | HealthReportSelfCreateOrConnectWithoutCommunityUserInput[]
    createMany?: HealthReportSelfCreateManyCommunityUserInputEnvelope
    connect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
  }

  export type WaterQualityReportCreateNestedManyWithoutCommunityUserInput = {
    create?: XOR<WaterQualityReportCreateWithoutCommunityUserInput, WaterQualityReportUncheckedCreateWithoutCommunityUserInput> | WaterQualityReportCreateWithoutCommunityUserInput[] | WaterQualityReportUncheckedCreateWithoutCommunityUserInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutCommunityUserInput | WaterQualityReportCreateOrConnectWithoutCommunityUserInput[]
    createMany?: WaterQualityReportCreateManyCommunityUserInputEnvelope
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
  }

  export type HealthReportSelfUncheckedCreateNestedManyWithoutCommunityUserInput = {
    create?: XOR<HealthReportSelfCreateWithoutCommunityUserInput, HealthReportSelfUncheckedCreateWithoutCommunityUserInput> | HealthReportSelfCreateWithoutCommunityUserInput[] | HealthReportSelfUncheckedCreateWithoutCommunityUserInput[]
    connectOrCreate?: HealthReportSelfCreateOrConnectWithoutCommunityUserInput | HealthReportSelfCreateOrConnectWithoutCommunityUserInput[]
    createMany?: HealthReportSelfCreateManyCommunityUserInputEnvelope
    connect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
  }

  export type WaterQualityReportUncheckedCreateNestedManyWithoutCommunityUserInput = {
    create?: XOR<WaterQualityReportCreateWithoutCommunityUserInput, WaterQualityReportUncheckedCreateWithoutCommunityUserInput> | WaterQualityReportCreateWithoutCommunityUserInput[] | WaterQualityReportUncheckedCreateWithoutCommunityUserInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutCommunityUserInput | WaterQualityReportCreateOrConnectWithoutCommunityUserInput[]
    createMany?: WaterQualityReportCreateManyCommunityUserInputEnvelope
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
  }

  export type LocationUpdateOneRequiredWithoutCommunityUsersNestedInput = {
    connect?: LocationWhereUniqueInput
    update?: XOR<XOR<LocationUpdateToOneWithWhereWithoutCommunityUsersInput, LocationUpdateWithoutCommunityUsersInput>, LocationUncheckedUpdateWithoutCommunityUsersInput>
  }

  export type HealthReportSelfUpdateManyWithoutCommunityUserNestedInput = {
    create?: XOR<HealthReportSelfCreateWithoutCommunityUserInput, HealthReportSelfUncheckedCreateWithoutCommunityUserInput> | HealthReportSelfCreateWithoutCommunityUserInput[] | HealthReportSelfUncheckedCreateWithoutCommunityUserInput[]
    connectOrCreate?: HealthReportSelfCreateOrConnectWithoutCommunityUserInput | HealthReportSelfCreateOrConnectWithoutCommunityUserInput[]
    upsert?: HealthReportSelfUpsertWithWhereUniqueWithoutCommunityUserInput | HealthReportSelfUpsertWithWhereUniqueWithoutCommunityUserInput[]
    createMany?: HealthReportSelfCreateManyCommunityUserInputEnvelope
    set?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    disconnect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    delete?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    connect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    update?: HealthReportSelfUpdateWithWhereUniqueWithoutCommunityUserInput | HealthReportSelfUpdateWithWhereUniqueWithoutCommunityUserInput[]
    updateMany?: HealthReportSelfUpdateManyWithWhereWithoutCommunityUserInput | HealthReportSelfUpdateManyWithWhereWithoutCommunityUserInput[]
    deleteMany?: HealthReportSelfScalarWhereInput | HealthReportSelfScalarWhereInput[]
  }

  export type WaterQualityReportUpdateManyWithoutCommunityUserNestedInput = {
    create?: XOR<WaterQualityReportCreateWithoutCommunityUserInput, WaterQualityReportUncheckedCreateWithoutCommunityUserInput> | WaterQualityReportCreateWithoutCommunityUserInput[] | WaterQualityReportUncheckedCreateWithoutCommunityUserInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutCommunityUserInput | WaterQualityReportCreateOrConnectWithoutCommunityUserInput[]
    upsert?: WaterQualityReportUpsertWithWhereUniqueWithoutCommunityUserInput | WaterQualityReportUpsertWithWhereUniqueWithoutCommunityUserInput[]
    createMany?: WaterQualityReportCreateManyCommunityUserInputEnvelope
    set?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    disconnect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    delete?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    update?: WaterQualityReportUpdateWithWhereUniqueWithoutCommunityUserInput | WaterQualityReportUpdateWithWhereUniqueWithoutCommunityUserInput[]
    updateMany?: WaterQualityReportUpdateManyWithWhereWithoutCommunityUserInput | WaterQualityReportUpdateManyWithWhereWithoutCommunityUserInput[]
    deleteMany?: WaterQualityReportScalarWhereInput | WaterQualityReportScalarWhereInput[]
  }

  export type HealthReportSelfUncheckedUpdateManyWithoutCommunityUserNestedInput = {
    create?: XOR<HealthReportSelfCreateWithoutCommunityUserInput, HealthReportSelfUncheckedCreateWithoutCommunityUserInput> | HealthReportSelfCreateWithoutCommunityUserInput[] | HealthReportSelfUncheckedCreateWithoutCommunityUserInput[]
    connectOrCreate?: HealthReportSelfCreateOrConnectWithoutCommunityUserInput | HealthReportSelfCreateOrConnectWithoutCommunityUserInput[]
    upsert?: HealthReportSelfUpsertWithWhereUniqueWithoutCommunityUserInput | HealthReportSelfUpsertWithWhereUniqueWithoutCommunityUserInput[]
    createMany?: HealthReportSelfCreateManyCommunityUserInputEnvelope
    set?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    disconnect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    delete?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    connect?: HealthReportSelfWhereUniqueInput | HealthReportSelfWhereUniqueInput[]
    update?: HealthReportSelfUpdateWithWhereUniqueWithoutCommunityUserInput | HealthReportSelfUpdateWithWhereUniqueWithoutCommunityUserInput[]
    updateMany?: HealthReportSelfUpdateManyWithWhereWithoutCommunityUserInput | HealthReportSelfUpdateManyWithWhereWithoutCommunityUserInput[]
    deleteMany?: HealthReportSelfScalarWhereInput | HealthReportSelfScalarWhereInput[]
  }

  export type WaterQualityReportUncheckedUpdateManyWithoutCommunityUserNestedInput = {
    create?: XOR<WaterQualityReportCreateWithoutCommunityUserInput, WaterQualityReportUncheckedCreateWithoutCommunityUserInput> | WaterQualityReportCreateWithoutCommunityUserInput[] | WaterQualityReportUncheckedCreateWithoutCommunityUserInput[]
    connectOrCreate?: WaterQualityReportCreateOrConnectWithoutCommunityUserInput | WaterQualityReportCreateOrConnectWithoutCommunityUserInput[]
    upsert?: WaterQualityReportUpsertWithWhereUniqueWithoutCommunityUserInput | WaterQualityReportUpsertWithWhereUniqueWithoutCommunityUserInput[]
    createMany?: WaterQualityReportCreateManyCommunityUserInputEnvelope
    set?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    disconnect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    delete?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    connect?: WaterQualityReportWhereUniqueInput | WaterQualityReportWhereUniqueInput[]
    update?: WaterQualityReportUpdateWithWhereUniqueWithoutCommunityUserInput | WaterQualityReportUpdateWithWhereUniqueWithoutCommunityUserInput[]
    updateMany?: WaterQualityReportUpdateManyWithWhereWithoutCommunityUserInput | WaterQualityReportUpdateManyWithWhereWithoutCommunityUserInput[]
    deleteMany?: WaterQualityReportScalarWhereInput | WaterQualityReportScalarWhereInput[]
  }

  export type LocationCreateNestedOneWithoutAdminsInput = {
    connect?: LocationWhereUniqueInput
  }

  export type LocationUpdateOneRequiredWithoutAdminsNestedInput = {
    connect?: LocationWhereUniqueInput
    update?: XOR<XOR<LocationUpdateToOneWithWhereWithoutAdminsInput, LocationUpdateWithoutAdminsInput>, LocationUncheckedUpdateWithoutAdminsInput>
  }

  export type HealthReportSelfCreatesymptomsInput = {
    set: string[]
  }

  export type HealthOfficialCreateNestedOneWithoutReportsInput = {
    create?: XOR<HealthOfficialCreateWithoutReportsInput, HealthOfficialUncheckedCreateWithoutReportsInput>
    connectOrCreate?: HealthOfficialCreateOrConnectWithoutReportsInput
    connect?: HealthOfficialWhereUniqueInput
  }

  export type VolunteerCreateNestedOneWithoutReportsInput = {
    create?: XOR<VolunteerCreateWithoutReportsInput, VolunteerUncheckedCreateWithoutReportsInput>
    connectOrCreate?: VolunteerCreateOrConnectWithoutReportsInput
    connect?: VolunteerWhereUniqueInput
  }

  export type CommunityUserCreateNestedOneWithoutReportsInput = {
    create?: XOR<CommunityUserCreateWithoutReportsInput, CommunityUserUncheckedCreateWithoutReportsInput>
    connectOrCreate?: CommunityUserCreateOrConnectWithoutReportsInput
    connect?: CommunityUserWhereUniqueInput
  }

  export type HealthReportSelfUpdatesymptomsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type EnumDiseaseFieldUpdateOperationsInput = {
    set?: $Enums.Disease
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type HealthOfficialUpdateOneWithoutReportsNestedInput = {
    create?: XOR<HealthOfficialCreateWithoutReportsInput, HealthOfficialUncheckedCreateWithoutReportsInput>
    connectOrCreate?: HealthOfficialCreateOrConnectWithoutReportsInput
    upsert?: HealthOfficialUpsertWithoutReportsInput
    disconnect?: HealthOfficialWhereInput | boolean
    delete?: HealthOfficialWhereInput | boolean
    connect?: HealthOfficialWhereUniqueInput
    update?: XOR<XOR<HealthOfficialUpdateToOneWithWhereWithoutReportsInput, HealthOfficialUpdateWithoutReportsInput>, HealthOfficialUncheckedUpdateWithoutReportsInput>
  }

  export type VolunteerUpdateOneWithoutReportsNestedInput = {
    create?: XOR<VolunteerCreateWithoutReportsInput, VolunteerUncheckedCreateWithoutReportsInput>
    connectOrCreate?: VolunteerCreateOrConnectWithoutReportsInput
    upsert?: VolunteerUpsertWithoutReportsInput
    disconnect?: VolunteerWhereInput | boolean
    delete?: VolunteerWhereInput | boolean
    connect?: VolunteerWhereUniqueInput
    update?: XOR<XOR<VolunteerUpdateToOneWithWhereWithoutReportsInput, VolunteerUpdateWithoutReportsInput>, VolunteerUncheckedUpdateWithoutReportsInput>
  }

  export type CommunityUserUpdateOneWithoutReportsNestedInput = {
    create?: XOR<CommunityUserCreateWithoutReportsInput, CommunityUserUncheckedCreateWithoutReportsInput>
    connectOrCreate?: CommunityUserCreateOrConnectWithoutReportsInput
    upsert?: CommunityUserUpsertWithoutReportsInput
    disconnect?: CommunityUserWhereInput | boolean
    delete?: CommunityUserWhereInput | boolean
    connect?: CommunityUserWhereUniqueInput
    update?: XOR<XOR<CommunityUserUpdateToOneWithWhereWithoutReportsInput, CommunityUserUpdateWithoutReportsInput>, CommunityUserUncheckedUpdateWithoutReportsInput>
  }

  export type HealthReportOthersCreatesymptomsInput = {
    set: string[]
  }

  export type VolunteerCreateNestedOneWithoutHealthReportOthersInput = {
    create?: XOR<VolunteerCreateWithoutHealthReportOthersInput, VolunteerUncheckedCreateWithoutHealthReportOthersInput>
    connectOrCreate?: VolunteerCreateOrConnectWithoutHealthReportOthersInput
    connect?: VolunteerWhereUniqueInput
  }

  export type LocationCreateNestedOneWithoutHealthReportOthersInput = {
    connect?: LocationWhereUniqueInput
  }

  export type EnumGenderFieldUpdateOperationsInput = {
    set?: $Enums.Gender
  }

  export type HealthReportOthersUpdatesymptomsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type EnumReportStatusFieldUpdateOperationsInput = {
    set?: $Enums.ReportStatus
  }

  export type VolunteerUpdateOneRequiredWithoutHealthReportOthersNestedInput = {
    create?: XOR<VolunteerCreateWithoutHealthReportOthersInput, VolunteerUncheckedCreateWithoutHealthReportOthersInput>
    connectOrCreate?: VolunteerCreateOrConnectWithoutHealthReportOthersInput
    upsert?: VolunteerUpsertWithoutHealthReportOthersInput
    connect?: VolunteerWhereUniqueInput
    update?: XOR<XOR<VolunteerUpdateToOneWithWhereWithoutHealthReportOthersInput, VolunteerUpdateWithoutHealthReportOthersInput>, VolunteerUncheckedUpdateWithoutHealthReportOthersInput>
  }

  export type LocationUpdateOneRequiredWithoutHealthReportOthersNestedInput = {
    connect?: LocationWhereUniqueInput
    update?: XOR<XOR<LocationUpdateToOneWithWhereWithoutHealthReportOthersInput, LocationUpdateWithoutHealthReportOthersInput>, LocationUncheckedUpdateWithoutHealthReportOthersInput>
  }

  export type LocationCreateNestedOneWithoutTasksInput = {
    connect?: LocationWhereUniqueInput
  }

  export type VolunteerCreateNestedOneWithoutTasksInput = {
    create?: XOR<VolunteerCreateWithoutTasksInput, VolunteerUncheckedCreateWithoutTasksInput>
    connectOrCreate?: VolunteerCreateOrConnectWithoutTasksInput
    connect?: VolunteerWhereUniqueInput
  }

  export type HealthOfficialCreateNestedOneWithoutTasksInput = {
    create?: XOR<HealthOfficialCreateWithoutTasksInput, HealthOfficialUncheckedCreateWithoutTasksInput>
    connectOrCreate?: HealthOfficialCreateOrConnectWithoutTasksInput
    connect?: HealthOfficialWhereUniqueInput
  }

  export type EnumTaskTypeFieldUpdateOperationsInput = {
    set?: $Enums.TaskType
  }

  export type EnumTaskPriorityFieldUpdateOperationsInput = {
    set?: $Enums.TaskPriority
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type EnumTaskStatusFieldUpdateOperationsInput = {
    set?: $Enums.TaskStatus
  }

  export type LocationUpdateOneRequiredWithoutTasksNestedInput = {
    connect?: LocationWhereUniqueInput
    update?: XOR<XOR<LocationUpdateToOneWithWhereWithoutTasksInput, LocationUpdateWithoutTasksInput>, LocationUncheckedUpdateWithoutTasksInput>
  }

  export type VolunteerUpdateOneWithoutTasksNestedInput = {
    create?: XOR<VolunteerCreateWithoutTasksInput, VolunteerUncheckedCreateWithoutTasksInput>
    connectOrCreate?: VolunteerCreateOrConnectWithoutTasksInput
    upsert?: VolunteerUpsertWithoutTasksInput
    disconnect?: VolunteerWhereInput | boolean
    delete?: VolunteerWhereInput | boolean
    connect?: VolunteerWhereUniqueInput
    update?: XOR<XOR<VolunteerUpdateToOneWithWhereWithoutTasksInput, VolunteerUpdateWithoutTasksInput>, VolunteerUncheckedUpdateWithoutTasksInput>
  }

  export type HealthOfficialUpdateOneRequiredWithoutTasksNestedInput = {
    create?: XOR<HealthOfficialCreateWithoutTasksInput, HealthOfficialUncheckedCreateWithoutTasksInput>
    connectOrCreate?: HealthOfficialCreateOrConnectWithoutTasksInput
    upsert?: HealthOfficialUpsertWithoutTasksInput
    connect?: HealthOfficialWhereUniqueInput
    update?: XOR<XOR<HealthOfficialUpdateToOneWithWhereWithoutTasksInput, HealthOfficialUpdateWithoutTasksInput>, HealthOfficialUncheckedUpdateWithoutTasksInput>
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

  export type HealthOfficialUpdateManyWithoutLocationNestedInput = {
    create?: XOR<HealthOfficialCreateWithoutLocationInput, HealthOfficialUncheckedCreateWithoutLocationInput> | HealthOfficialCreateWithoutLocationInput[] | HealthOfficialUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: HealthOfficialCreateOrConnectWithoutLocationInput | HealthOfficialCreateOrConnectWithoutLocationInput[]
    upsert?: HealthOfficialUpsertWithWhereUniqueWithoutLocationInput | HealthOfficialUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: HealthOfficialCreateManyLocationInputEnvelope
    set?: HealthOfficialWhereUniqueInput | HealthOfficialWhereUniqueInput[]
    disconnect?: HealthOfficialWhereUniqueInput | HealthOfficialWhereUniqueInput[]
    delete?: HealthOfficialWhereUniqueInput | HealthOfficialWhereUniqueInput[]
    connect?: HealthOfficialWhereUniqueInput | HealthOfficialWhereUniqueInput[]
    update?: HealthOfficialUpdateWithWhereUniqueWithoutLocationInput | HealthOfficialUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: HealthOfficialUpdateManyWithWhereWithoutLocationInput | HealthOfficialUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: HealthOfficialScalarWhereInput | HealthOfficialScalarWhereInput[]
  }

  export type HealthOfficialUpdateManyWithoutHospitalLocationNestedInput = {
    create?: XOR<HealthOfficialCreateWithoutHospitalLocationInput, HealthOfficialUncheckedCreateWithoutHospitalLocationInput> | HealthOfficialCreateWithoutHospitalLocationInput[] | HealthOfficialUncheckedCreateWithoutHospitalLocationInput[]
    connectOrCreate?: HealthOfficialCreateOrConnectWithoutHospitalLocationInput | HealthOfficialCreateOrConnectWithoutHospitalLocationInput[]
    upsert?: HealthOfficialUpsertWithWhereUniqueWithoutHospitalLocationInput | HealthOfficialUpsertWithWhereUniqueWithoutHospitalLocationInput[]
    createMany?: HealthOfficialCreateManyHospitalLocationInputEnvelope
    set?: HealthOfficialWhereUniqueInput | HealthOfficialWhereUniqueInput[]
    disconnect?: HealthOfficialWhereUniqueInput | HealthOfficialWhereUniqueInput[]
    delete?: HealthOfficialWhereUniqueInput | HealthOfficialWhereUniqueInput[]
    connect?: HealthOfficialWhereUniqueInput | HealthOfficialWhereUniqueInput[]
    update?: HealthOfficialUpdateWithWhereUniqueWithoutHospitalLocationInput | HealthOfficialUpdateWithWhereUniqueWithoutHospitalLocationInput[]
    updateMany?: HealthOfficialUpdateManyWithWhereWithoutHospitalLocationInput | HealthOfficialUpdateManyWithWhereWithoutHospitalLocationInput[]
    deleteMany?: HealthOfficialScalarWhereInput | HealthOfficialScalarWhereInput[]
  }

  export type VolunteerUpdateManyWithoutLocationNestedInput = {
    create?: XOR<VolunteerCreateWithoutLocationInput, VolunteerUncheckedCreateWithoutLocationInput> | VolunteerCreateWithoutLocationInput[] | VolunteerUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: VolunteerCreateOrConnectWithoutLocationInput | VolunteerCreateOrConnectWithoutLocationInput[]
    upsert?: VolunteerUpsertWithWhereUniqueWithoutLocationInput | VolunteerUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: VolunteerCreateManyLocationInputEnvelope
    set?: VolunteerWhereUniqueInput | VolunteerWhereUniqueInput[]
    disconnect?: VolunteerWhereUniqueInput | VolunteerWhereUniqueInput[]
    delete?: VolunteerWhereUniqueInput | VolunteerWhereUniqueInput[]
    connect?: VolunteerWhereUniqueInput | VolunteerWhereUniqueInput[]
    update?: VolunteerUpdateWithWhereUniqueWithoutLocationInput | VolunteerUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: VolunteerUpdateManyWithWhereWithoutLocationInput | VolunteerUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: VolunteerScalarWhereInput | VolunteerScalarWhereInput[]
  }

  export type CommunityUserUpdateManyWithoutLocationNestedInput = {
    create?: XOR<CommunityUserCreateWithoutLocationInput, CommunityUserUncheckedCreateWithoutLocationInput> | CommunityUserCreateWithoutLocationInput[] | CommunityUserUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: CommunityUserCreateOrConnectWithoutLocationInput | CommunityUserCreateOrConnectWithoutLocationInput[]
    upsert?: CommunityUserUpsertWithWhereUniqueWithoutLocationInput | CommunityUserUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: CommunityUserCreateManyLocationInputEnvelope
    set?: CommunityUserWhereUniqueInput | CommunityUserWhereUniqueInput[]
    disconnect?: CommunityUserWhereUniqueInput | CommunityUserWhereUniqueInput[]
    delete?: CommunityUserWhereUniqueInput | CommunityUserWhereUniqueInput[]
    connect?: CommunityUserWhereUniqueInput | CommunityUserWhereUniqueInput[]
    update?: CommunityUserUpdateWithWhereUniqueWithoutLocationInput | CommunityUserUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: CommunityUserUpdateManyWithWhereWithoutLocationInput | CommunityUserUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: CommunityUserScalarWhereInput | CommunityUserScalarWhereInput[]
  }

  export type AdminUpdateManyWithoutLocationNestedInput = {
    create?: XOR<AdminCreateWithoutLocationInput, AdminUncheckedCreateWithoutLocationInput> | AdminCreateWithoutLocationInput[] | AdminUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: AdminCreateOrConnectWithoutLocationInput | AdminCreateOrConnectWithoutLocationInput[]
    upsert?: AdminUpsertWithWhereUniqueWithoutLocationInput | AdminUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: AdminCreateManyLocationInputEnvelope
    set?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    disconnect?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    delete?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    connect?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    update?: AdminUpdateWithWhereUniqueWithoutLocationInput | AdminUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: AdminUpdateManyWithWhereWithoutLocationInput | AdminUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: AdminScalarWhereInput | AdminScalarWhereInput[]
  }

  export type TaskUpdateManyWithoutLocationNestedInput = {
    create?: XOR<TaskCreateWithoutLocationInput, TaskUncheckedCreateWithoutLocationInput> | TaskCreateWithoutLocationInput[] | TaskUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: TaskCreateOrConnectWithoutLocationInput | TaskCreateOrConnectWithoutLocationInput[]
    upsert?: TaskUpsertWithWhereUniqueWithoutLocationInput | TaskUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: TaskCreateManyLocationInputEnvelope
    set?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    disconnect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    delete?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    connect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    update?: TaskUpdateWithWhereUniqueWithoutLocationInput | TaskUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: TaskUpdateManyWithWhereWithoutLocationInput | TaskUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: TaskScalarWhereInput | TaskScalarWhereInput[]
  }

  export type HealthReportOthersUpdateManyWithoutPatientLocationNestedInput = {
    create?: XOR<HealthReportOthersCreateWithoutPatientLocationInput, HealthReportOthersUncheckedCreateWithoutPatientLocationInput> | HealthReportOthersCreateWithoutPatientLocationInput[] | HealthReportOthersUncheckedCreateWithoutPatientLocationInput[]
    connectOrCreate?: HealthReportOthersCreateOrConnectWithoutPatientLocationInput | HealthReportOthersCreateOrConnectWithoutPatientLocationInput[]
    upsert?: HealthReportOthersUpsertWithWhereUniqueWithoutPatientLocationInput | HealthReportOthersUpsertWithWhereUniqueWithoutPatientLocationInput[]
    createMany?: HealthReportOthersCreateManyPatientLocationInputEnvelope
    set?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
    disconnect?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
    delete?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
    connect?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
    update?: HealthReportOthersUpdateWithWhereUniqueWithoutPatientLocationInput | HealthReportOthersUpdateWithWhereUniqueWithoutPatientLocationInput[]
    updateMany?: HealthReportOthersUpdateManyWithWhereWithoutPatientLocationInput | HealthReportOthersUpdateManyWithWhereWithoutPatientLocationInput[]
    deleteMany?: HealthReportOthersScalarWhereInput | HealthReportOthersScalarWhereInput[]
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

  export type HealthOfficialUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: XOR<HealthOfficialCreateWithoutLocationInput, HealthOfficialUncheckedCreateWithoutLocationInput> | HealthOfficialCreateWithoutLocationInput[] | HealthOfficialUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: HealthOfficialCreateOrConnectWithoutLocationInput | HealthOfficialCreateOrConnectWithoutLocationInput[]
    upsert?: HealthOfficialUpsertWithWhereUniqueWithoutLocationInput | HealthOfficialUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: HealthOfficialCreateManyLocationInputEnvelope
    set?: HealthOfficialWhereUniqueInput | HealthOfficialWhereUniqueInput[]
    disconnect?: HealthOfficialWhereUniqueInput | HealthOfficialWhereUniqueInput[]
    delete?: HealthOfficialWhereUniqueInput | HealthOfficialWhereUniqueInput[]
    connect?: HealthOfficialWhereUniqueInput | HealthOfficialWhereUniqueInput[]
    update?: HealthOfficialUpdateWithWhereUniqueWithoutLocationInput | HealthOfficialUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: HealthOfficialUpdateManyWithWhereWithoutLocationInput | HealthOfficialUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: HealthOfficialScalarWhereInput | HealthOfficialScalarWhereInput[]
  }

  export type HealthOfficialUncheckedUpdateManyWithoutHospitalLocationNestedInput = {
    create?: XOR<HealthOfficialCreateWithoutHospitalLocationInput, HealthOfficialUncheckedCreateWithoutHospitalLocationInput> | HealthOfficialCreateWithoutHospitalLocationInput[] | HealthOfficialUncheckedCreateWithoutHospitalLocationInput[]
    connectOrCreate?: HealthOfficialCreateOrConnectWithoutHospitalLocationInput | HealthOfficialCreateOrConnectWithoutHospitalLocationInput[]
    upsert?: HealthOfficialUpsertWithWhereUniqueWithoutHospitalLocationInput | HealthOfficialUpsertWithWhereUniqueWithoutHospitalLocationInput[]
    createMany?: HealthOfficialCreateManyHospitalLocationInputEnvelope
    set?: HealthOfficialWhereUniqueInput | HealthOfficialWhereUniqueInput[]
    disconnect?: HealthOfficialWhereUniqueInput | HealthOfficialWhereUniqueInput[]
    delete?: HealthOfficialWhereUniqueInput | HealthOfficialWhereUniqueInput[]
    connect?: HealthOfficialWhereUniqueInput | HealthOfficialWhereUniqueInput[]
    update?: HealthOfficialUpdateWithWhereUniqueWithoutHospitalLocationInput | HealthOfficialUpdateWithWhereUniqueWithoutHospitalLocationInput[]
    updateMany?: HealthOfficialUpdateManyWithWhereWithoutHospitalLocationInput | HealthOfficialUpdateManyWithWhereWithoutHospitalLocationInput[]
    deleteMany?: HealthOfficialScalarWhereInput | HealthOfficialScalarWhereInput[]
  }

  export type VolunteerUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: XOR<VolunteerCreateWithoutLocationInput, VolunteerUncheckedCreateWithoutLocationInput> | VolunteerCreateWithoutLocationInput[] | VolunteerUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: VolunteerCreateOrConnectWithoutLocationInput | VolunteerCreateOrConnectWithoutLocationInput[]
    upsert?: VolunteerUpsertWithWhereUniqueWithoutLocationInput | VolunteerUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: VolunteerCreateManyLocationInputEnvelope
    set?: VolunteerWhereUniqueInput | VolunteerWhereUniqueInput[]
    disconnect?: VolunteerWhereUniqueInput | VolunteerWhereUniqueInput[]
    delete?: VolunteerWhereUniqueInput | VolunteerWhereUniqueInput[]
    connect?: VolunteerWhereUniqueInput | VolunteerWhereUniqueInput[]
    update?: VolunteerUpdateWithWhereUniqueWithoutLocationInput | VolunteerUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: VolunteerUpdateManyWithWhereWithoutLocationInput | VolunteerUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: VolunteerScalarWhereInput | VolunteerScalarWhereInput[]
  }

  export type CommunityUserUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: XOR<CommunityUserCreateWithoutLocationInput, CommunityUserUncheckedCreateWithoutLocationInput> | CommunityUserCreateWithoutLocationInput[] | CommunityUserUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: CommunityUserCreateOrConnectWithoutLocationInput | CommunityUserCreateOrConnectWithoutLocationInput[]
    upsert?: CommunityUserUpsertWithWhereUniqueWithoutLocationInput | CommunityUserUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: CommunityUserCreateManyLocationInputEnvelope
    set?: CommunityUserWhereUniqueInput | CommunityUserWhereUniqueInput[]
    disconnect?: CommunityUserWhereUniqueInput | CommunityUserWhereUniqueInput[]
    delete?: CommunityUserWhereUniqueInput | CommunityUserWhereUniqueInput[]
    connect?: CommunityUserWhereUniqueInput | CommunityUserWhereUniqueInput[]
    update?: CommunityUserUpdateWithWhereUniqueWithoutLocationInput | CommunityUserUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: CommunityUserUpdateManyWithWhereWithoutLocationInput | CommunityUserUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: CommunityUserScalarWhereInput | CommunityUserScalarWhereInput[]
  }

  export type AdminUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: XOR<AdminCreateWithoutLocationInput, AdminUncheckedCreateWithoutLocationInput> | AdminCreateWithoutLocationInput[] | AdminUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: AdminCreateOrConnectWithoutLocationInput | AdminCreateOrConnectWithoutLocationInput[]
    upsert?: AdminUpsertWithWhereUniqueWithoutLocationInput | AdminUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: AdminCreateManyLocationInputEnvelope
    set?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    disconnect?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    delete?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    connect?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    update?: AdminUpdateWithWhereUniqueWithoutLocationInput | AdminUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: AdminUpdateManyWithWhereWithoutLocationInput | AdminUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: AdminScalarWhereInput | AdminScalarWhereInput[]
  }

  export type TaskUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: XOR<TaskCreateWithoutLocationInput, TaskUncheckedCreateWithoutLocationInput> | TaskCreateWithoutLocationInput[] | TaskUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: TaskCreateOrConnectWithoutLocationInput | TaskCreateOrConnectWithoutLocationInput[]
    upsert?: TaskUpsertWithWhereUniqueWithoutLocationInput | TaskUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: TaskCreateManyLocationInputEnvelope
    set?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    disconnect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    delete?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    connect?: TaskWhereUniqueInput | TaskWhereUniqueInput[]
    update?: TaskUpdateWithWhereUniqueWithoutLocationInput | TaskUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: TaskUpdateManyWithWhereWithoutLocationInput | TaskUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: TaskScalarWhereInput | TaskScalarWhereInput[]
  }

  export type HealthReportOthersUncheckedUpdateManyWithoutPatientLocationNestedInput = {
    create?: XOR<HealthReportOthersCreateWithoutPatientLocationInput, HealthReportOthersUncheckedCreateWithoutPatientLocationInput> | HealthReportOthersCreateWithoutPatientLocationInput[] | HealthReportOthersUncheckedCreateWithoutPatientLocationInput[]
    connectOrCreate?: HealthReportOthersCreateOrConnectWithoutPatientLocationInput | HealthReportOthersCreateOrConnectWithoutPatientLocationInput[]
    upsert?: HealthReportOthersUpsertWithWhereUniqueWithoutPatientLocationInput | HealthReportOthersUpsertWithWhereUniqueWithoutPatientLocationInput[]
    createMany?: HealthReportOthersCreateManyPatientLocationInputEnvelope
    set?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
    disconnect?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
    delete?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
    connect?: HealthReportOthersWhereUniqueInput | HealthReportOthersWhereUniqueInput[]
    update?: HealthReportOthersUpdateWithWhereUniqueWithoutPatientLocationInput | HealthReportOthersUpdateWithWhereUniqueWithoutPatientLocationInput[]
    updateMany?: HealthReportOthersUpdateManyWithWhereWithoutPatientLocationInput | HealthReportOthersUpdateManyWithWhereWithoutPatientLocationInput[]
    deleteMany?: HealthReportOthersScalarWhereInput | HealthReportOthersScalarWhereInput[]
  }

  export type LocationCreateNestedOneWithoutWaterQualityReportInput = {
    connect?: LocationWhereUniqueInput
  }

  export type VolunteerCreateNestedOneWithoutWaterQualityReportsInput = {
    create?: XOR<VolunteerCreateWithoutWaterQualityReportsInput, VolunteerUncheckedCreateWithoutWaterQualityReportsInput>
    connectOrCreate?: VolunteerCreateOrConnectWithoutWaterQualityReportsInput
    connect?: VolunteerWhereUniqueInput
  }

  export type HealthOfficialCreateNestedOneWithoutWaterQualityReportsInput = {
    create?: XOR<HealthOfficialCreateWithoutWaterQualityReportsInput, HealthOfficialUncheckedCreateWithoutWaterQualityReportsInput>
    connectOrCreate?: HealthOfficialCreateOrConnectWithoutWaterQualityReportsInput
    connect?: HealthOfficialWhereUniqueInput
  }

  export type CommunityUserCreateNestedOneWithoutWaterQualityReportsInput = {
    create?: XOR<CommunityUserCreateWithoutWaterQualityReportsInput, CommunityUserUncheckedCreateWithoutWaterQualityReportsInput>
    connectOrCreate?: CommunityUserCreateOrConnectWithoutWaterQualityReportsInput
    connect?: CommunityUserWhereUniqueInput
  }

  export type EnumWaterTasteFieldUpdateOperationsInput = {
    set?: $Enums.WaterTaste
  }

  export type EnumWaterLooksFieldUpdateOperationsInput = {
    set?: $Enums.WaterLooks
  }

  export type EnumWaterSourceFieldUpdateOperationsInput = {
    set?: $Enums.WaterSource
  }

  export type LocationUpdateOneRequiredWithoutWaterQualityReportNestedInput = {
    connect?: LocationWhereUniqueInput
    update?: XOR<XOR<LocationUpdateToOneWithWhereWithoutWaterQualityReportInput, LocationUpdateWithoutWaterQualityReportInput>, LocationUncheckedUpdateWithoutWaterQualityReportInput>
  }

  export type VolunteerUpdateOneWithoutWaterQualityReportsNestedInput = {
    create?: XOR<VolunteerCreateWithoutWaterQualityReportsInput, VolunteerUncheckedCreateWithoutWaterQualityReportsInput>
    connectOrCreate?: VolunteerCreateOrConnectWithoutWaterQualityReportsInput
    upsert?: VolunteerUpsertWithoutWaterQualityReportsInput
    disconnect?: VolunteerWhereInput | boolean
    delete?: VolunteerWhereInput | boolean
    connect?: VolunteerWhereUniqueInput
    update?: XOR<XOR<VolunteerUpdateToOneWithWhereWithoutWaterQualityReportsInput, VolunteerUpdateWithoutWaterQualityReportsInput>, VolunteerUncheckedUpdateWithoutWaterQualityReportsInput>
  }

  export type HealthOfficialUpdateOneWithoutWaterQualityReportsNestedInput = {
    create?: XOR<HealthOfficialCreateWithoutWaterQualityReportsInput, HealthOfficialUncheckedCreateWithoutWaterQualityReportsInput>
    connectOrCreate?: HealthOfficialCreateOrConnectWithoutWaterQualityReportsInput
    upsert?: HealthOfficialUpsertWithoutWaterQualityReportsInput
    disconnect?: HealthOfficialWhereInput | boolean
    delete?: HealthOfficialWhereInput | boolean
    connect?: HealthOfficialWhereUniqueInput
    update?: XOR<XOR<HealthOfficialUpdateToOneWithWhereWithoutWaterQualityReportsInput, HealthOfficialUpdateWithoutWaterQualityReportsInput>, HealthOfficialUncheckedUpdateWithoutWaterQualityReportsInput>
  }

  export type CommunityUserUpdateOneWithoutWaterQualityReportsNestedInput = {
    create?: XOR<CommunityUserCreateWithoutWaterQualityReportsInput, CommunityUserUncheckedCreateWithoutWaterQualityReportsInput>
    connectOrCreate?: CommunityUserCreateOrConnectWithoutWaterQualityReportsInput
    upsert?: CommunityUserUpsertWithoutWaterQualityReportsInput
    disconnect?: CommunityUserWhereInput | boolean
    delete?: CommunityUserWhereInput | boolean
    connect?: CommunityUserWhereUniqueInput
    update?: XOR<XOR<CommunityUserUpdateToOneWithWhereWithoutWaterQualityReportsInput, CommunityUserUpdateWithoutWaterQualityReportsInput>, CommunityUserUncheckedUpdateWithoutWaterQualityReportsInput>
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

  export type NestedEnumDiseaseFilter<$PrismaModel = never> = {
    equals?: $Enums.Disease | EnumDiseaseFieldRefInput<$PrismaModel>
    in?: $Enums.Disease[] | ListEnumDiseaseFieldRefInput<$PrismaModel>
    notIn?: $Enums.Disease[] | ListEnumDiseaseFieldRefInput<$PrismaModel>
    not?: NestedEnumDiseaseFilter<$PrismaModel> | $Enums.Disease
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

  export type NestedEnumGenderFilter<$PrismaModel = never> = {
    equals?: $Enums.Gender | EnumGenderFieldRefInput<$PrismaModel>
    in?: $Enums.Gender[] | ListEnumGenderFieldRefInput<$PrismaModel>
    notIn?: $Enums.Gender[] | ListEnumGenderFieldRefInput<$PrismaModel>
    not?: NestedEnumGenderFilter<$PrismaModel> | $Enums.Gender
  }

  export type NestedEnumReportStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatus | EnumReportStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusFilter<$PrismaModel> | $Enums.ReportStatus
  }

  export type NestedEnumGenderWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Gender | EnumGenderFieldRefInput<$PrismaModel>
    in?: $Enums.Gender[] | ListEnumGenderFieldRefInput<$PrismaModel>
    notIn?: $Enums.Gender[] | ListEnumGenderFieldRefInput<$PrismaModel>
    not?: NestedEnumGenderWithAggregatesFilter<$PrismaModel> | $Enums.Gender
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumGenderFilter<$PrismaModel>
    _max?: NestedEnumGenderFilter<$PrismaModel>
  }

  export type NestedEnumReportStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatus | EnumReportStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusWithAggregatesFilter<$PrismaModel> | $Enums.ReportStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReportStatusFilter<$PrismaModel>
    _max?: NestedEnumReportStatusFilter<$PrismaModel>
  }

  export type NestedEnumTaskTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.TaskType | EnumTaskTypeFieldRefInput<$PrismaModel>
    in?: $Enums.TaskType[] | ListEnumTaskTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.TaskType[] | ListEnumTaskTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumTaskTypeFilter<$PrismaModel> | $Enums.TaskType
  }

  export type NestedEnumTaskPriorityFilter<$PrismaModel = never> = {
    equals?: $Enums.TaskPriority | EnumTaskPriorityFieldRefInput<$PrismaModel>
    in?: $Enums.TaskPriority[] | ListEnumTaskPriorityFieldRefInput<$PrismaModel>
    notIn?: $Enums.TaskPriority[] | ListEnumTaskPriorityFieldRefInput<$PrismaModel>
    not?: NestedEnumTaskPriorityFilter<$PrismaModel> | $Enums.TaskPriority
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumTaskStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TaskStatus | EnumTaskStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TaskStatus[] | ListEnumTaskStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TaskStatus[] | ListEnumTaskStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTaskStatusFilter<$PrismaModel> | $Enums.TaskStatus
  }

  export type NestedEnumTaskTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TaskType | EnumTaskTypeFieldRefInput<$PrismaModel>
    in?: $Enums.TaskType[] | ListEnumTaskTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.TaskType[] | ListEnumTaskTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumTaskTypeWithAggregatesFilter<$PrismaModel> | $Enums.TaskType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTaskTypeFilter<$PrismaModel>
    _max?: NestedEnumTaskTypeFilter<$PrismaModel>
  }

  export type NestedEnumTaskPriorityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TaskPriority | EnumTaskPriorityFieldRefInput<$PrismaModel>
    in?: $Enums.TaskPriority[] | ListEnumTaskPriorityFieldRefInput<$PrismaModel>
    notIn?: $Enums.TaskPriority[] | ListEnumTaskPriorityFieldRefInput<$PrismaModel>
    not?: NestedEnumTaskPriorityWithAggregatesFilter<$PrismaModel> | $Enums.TaskPriority
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTaskPriorityFilter<$PrismaModel>
    _max?: NestedEnumTaskPriorityFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumTaskStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TaskStatus | EnumTaskStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TaskStatus[] | ListEnumTaskStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TaskStatus[] | ListEnumTaskStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTaskStatusWithAggregatesFilter<$PrismaModel> | $Enums.TaskStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTaskStatusFilter<$PrismaModel>
    _max?: NestedEnumTaskStatusFilter<$PrismaModel>
  }

  export type NestedEnumWaterTasteFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterTaste | EnumWaterTasteFieldRefInput<$PrismaModel>
    in?: $Enums.WaterTaste[] | ListEnumWaterTasteFieldRefInput<$PrismaModel>
    notIn?: $Enums.WaterTaste[] | ListEnumWaterTasteFieldRefInput<$PrismaModel>
    not?: NestedEnumWaterTasteFilter<$PrismaModel> | $Enums.WaterTaste
  }

  export type NestedEnumWaterLooksFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterLooks | EnumWaterLooksFieldRefInput<$PrismaModel>
    in?: $Enums.WaterLooks[] | ListEnumWaterLooksFieldRefInput<$PrismaModel>
    notIn?: $Enums.WaterLooks[] | ListEnumWaterLooksFieldRefInput<$PrismaModel>
    not?: NestedEnumWaterLooksFilter<$PrismaModel> | $Enums.WaterLooks
  }

  export type NestedEnumWaterSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterSource | EnumWaterSourceFieldRefInput<$PrismaModel>
    in?: $Enums.WaterSource[] | ListEnumWaterSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.WaterSource[] | ListEnumWaterSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumWaterSourceFilter<$PrismaModel> | $Enums.WaterSource
  }

  export type NestedEnumWaterTasteWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterTaste | EnumWaterTasteFieldRefInput<$PrismaModel>
    in?: $Enums.WaterTaste[] | ListEnumWaterTasteFieldRefInput<$PrismaModel>
    notIn?: $Enums.WaterTaste[] | ListEnumWaterTasteFieldRefInput<$PrismaModel>
    not?: NestedEnumWaterTasteWithAggregatesFilter<$PrismaModel> | $Enums.WaterTaste
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWaterTasteFilter<$PrismaModel>
    _max?: NestedEnumWaterTasteFilter<$PrismaModel>
  }

  export type NestedEnumWaterLooksWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterLooks | EnumWaterLooksFieldRefInput<$PrismaModel>
    in?: $Enums.WaterLooks[] | ListEnumWaterLooksFieldRefInput<$PrismaModel>
    notIn?: $Enums.WaterLooks[] | ListEnumWaterLooksFieldRefInput<$PrismaModel>
    not?: NestedEnumWaterLooksWithAggregatesFilter<$PrismaModel> | $Enums.WaterLooks
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWaterLooksFilter<$PrismaModel>
    _max?: NestedEnumWaterLooksFilter<$PrismaModel>
  }

  export type NestedEnumWaterSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterSource | EnumWaterSourceFieldRefInput<$PrismaModel>
    in?: $Enums.WaterSource[] | ListEnumWaterSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.WaterSource[] | ListEnumWaterSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumWaterSourceWithAggregatesFilter<$PrismaModel> | $Enums.WaterSource
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWaterSourceFilter<$PrismaModel>
    _max?: NestedEnumWaterSourceFilter<$PrismaModel>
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

  export type HealthReportSelfCreateWithoutHealthOfficialInput = {
    userType: $Enums.Role
    symptoms?: HealthReportSelfCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    createdAt?: Date | string
    updatedAt?: Date | string
    volunteer?: VolunteerCreateNestedOneWithoutReportsInput
    communityUser?: CommunityUserCreateNestedOneWithoutReportsInput
  }

  export type HealthReportSelfUncheckedCreateWithoutHealthOfficialInput = {
    id?: number
    communityUserId?: string | null
    volunteerId?: string | null
    userType: $Enums.Role
    symptoms?: HealthReportSelfCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type HealthReportSelfCreateOrConnectWithoutHealthOfficialInput = {
    where: HealthReportSelfWhereUniqueInput
    create: XOR<HealthReportSelfCreateWithoutHealthOfficialInput, HealthReportSelfUncheckedCreateWithoutHealthOfficialInput>
  }

  export type HealthReportSelfCreateManyHealthOfficialInputEnvelope = {
    data: HealthReportSelfCreateManyHealthOfficialInput | HealthReportSelfCreateManyHealthOfficialInput[]
    skipDuplicates?: boolean
  }

  export type TaskCreateWithoutHealthOfficialInput = {
    name?: string | null
    description?: string | null
    type: $Enums.TaskType
    priority?: $Enums.TaskPriority
    dateCompleted?: Date | string | null
    status?: $Enums.TaskStatus
    volunteerRequired: number
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutTasksInput
    volunteer?: VolunteerCreateNestedOneWithoutTasksInput
  }

  export type TaskUncheckedCreateWithoutHealthOfficialInput = {
    id?: number
    name?: string | null
    description?: string | null
    type: $Enums.TaskType
    priority?: $Enums.TaskPriority
    dateCompleted?: Date | string | null
    status?: $Enums.TaskStatus
    locationId: number
    volunteerId?: string | null
    volunteerRequired: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TaskCreateOrConnectWithoutHealthOfficialInput = {
    where: TaskWhereUniqueInput
    create: XOR<TaskCreateWithoutHealthOfficialInput, TaskUncheckedCreateWithoutHealthOfficialInput>
  }

  export type TaskCreateManyHealthOfficialInputEnvelope = {
    data: TaskCreateManyHealthOfficialInput | TaskCreateManyHealthOfficialInput[]
    skipDuplicates?: boolean
  }

  export type WaterQualityReportCreateWithoutHealthOfficialInput = {
    userType: $Enums.Role
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: $Enums.WaterTaste
    waterLooks: $Enums.WaterLooks
    waterSource: $Enums.WaterSource
    qualityPredicted: number
    deviceId: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
    location: LocationCreateNestedOneWithoutWaterQualityReportInput
    volunteer?: VolunteerCreateNestedOneWithoutWaterQualityReportsInput
    communityUser?: CommunityUserCreateNestedOneWithoutWaterQualityReportsInput
  }

  export type WaterQualityReportUncheckedCreateWithoutHealthOfficialInput = {
    id?: number
    communityUserId?: string | null
    volunteerId?: string | null
    userType: $Enums.Role
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: $Enums.WaterTaste
    waterLooks: $Enums.WaterLooks
    waterSource: $Enums.WaterSource
    qualityPredicted: number
    deviceId: number
    locationId: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
  }

  export type WaterQualityReportCreateOrConnectWithoutHealthOfficialInput = {
    where: WaterQualityReportWhereUniqueInput
    create: XOR<WaterQualityReportCreateWithoutHealthOfficialInput, WaterQualityReportUncheckedCreateWithoutHealthOfficialInput>
  }

  export type WaterQualityReportCreateManyHealthOfficialInputEnvelope = {
    data: WaterQualityReportCreateManyHealthOfficialInput | WaterQualityReportCreateManyHealthOfficialInput[]
    skipDuplicates?: boolean
  }

  export type LocationUpdateToOneWithWhereWithoutHealthOfficialsInput = {
    where?: LocationWhereInput
    data: XOR<LocationUpdateWithoutHealthOfficialsInput, LocationUncheckedUpdateWithoutHealthOfficialsInput>
  }

  export type LocationUpdateWithoutHealthOfficialsInput = {
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUpdateManyWithoutLocationNestedInput
    cluster?: LocationClusterUpdateOneWithoutLocationsNestedInput
    hospitalHealthOfficials?: HealthOfficialUpdateManyWithoutHospitalLocationNestedInput
    volunteers?: VolunteerUpdateManyWithoutLocationNestedInput
    communityUsers?: CommunityUserUpdateManyWithoutLocationNestedInput
    admins?: AdminUpdateManyWithoutLocationNestedInput
    tasks?: TaskUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUpdateManyWithoutPatientLocationNestedInput
  }

  export type LocationUncheckedUpdateWithoutHealthOfficialsInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    clusterId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUncheckedUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUncheckedUpdateManyWithoutHospitalLocationNestedInput
    volunteers?: VolunteerUncheckedUpdateManyWithoutLocationNestedInput
    communityUsers?: CommunityUserUncheckedUpdateManyWithoutLocationNestedInput
    admins?: AdminUncheckedUpdateManyWithoutLocationNestedInput
    tasks?: TaskUncheckedUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUncheckedUpdateManyWithoutPatientLocationNestedInput
  }

  export type LocationUpdateToOneWithWhereWithoutHospitalHealthOfficialsInput = {
    where?: LocationWhereInput
    data: XOR<LocationUpdateWithoutHospitalHealthOfficialsInput, LocationUncheckedUpdateWithoutHospitalHealthOfficialsInput>
  }

  export type LocationUpdateWithoutHospitalHealthOfficialsInput = {
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUpdateManyWithoutLocationNestedInput
    cluster?: LocationClusterUpdateOneWithoutLocationsNestedInput
    healthOfficials?: HealthOfficialUpdateManyWithoutLocationNestedInput
    volunteers?: VolunteerUpdateManyWithoutLocationNestedInput
    communityUsers?: CommunityUserUpdateManyWithoutLocationNestedInput
    admins?: AdminUpdateManyWithoutLocationNestedInput
    tasks?: TaskUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUpdateManyWithoutPatientLocationNestedInput
  }

  export type LocationUncheckedUpdateWithoutHospitalHealthOfficialsInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    clusterId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUncheckedUpdateManyWithoutLocationNestedInput
    healthOfficials?: HealthOfficialUncheckedUpdateManyWithoutLocationNestedInput
    volunteers?: VolunteerUncheckedUpdateManyWithoutLocationNestedInput
    communityUsers?: CommunityUserUncheckedUpdateManyWithoutLocationNestedInput
    admins?: AdminUncheckedUpdateManyWithoutLocationNestedInput
    tasks?: TaskUncheckedUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUncheckedUpdateManyWithoutPatientLocationNestedInput
  }

  export type HealthReportSelfUpsertWithWhereUniqueWithoutHealthOfficialInput = {
    where: HealthReportSelfWhereUniqueInput
    update: XOR<HealthReportSelfUpdateWithoutHealthOfficialInput, HealthReportSelfUncheckedUpdateWithoutHealthOfficialInput>
    create: XOR<HealthReportSelfCreateWithoutHealthOfficialInput, HealthReportSelfUncheckedCreateWithoutHealthOfficialInput>
  }

  export type HealthReportSelfUpdateWithWhereUniqueWithoutHealthOfficialInput = {
    where: HealthReportSelfWhereUniqueInput
    data: XOR<HealthReportSelfUpdateWithoutHealthOfficialInput, HealthReportSelfUncheckedUpdateWithoutHealthOfficialInput>
  }

  export type HealthReportSelfUpdateManyWithWhereWithoutHealthOfficialInput = {
    where: HealthReportSelfScalarWhereInput
    data: XOR<HealthReportSelfUpdateManyMutationInput, HealthReportSelfUncheckedUpdateManyWithoutHealthOfficialInput>
  }

  export type HealthReportSelfScalarWhereInput = {
    AND?: HealthReportSelfScalarWhereInput | HealthReportSelfScalarWhereInput[]
    OR?: HealthReportSelfScalarWhereInput[]
    NOT?: HealthReportSelfScalarWhereInput | HealthReportSelfScalarWhereInput[]
    id?: IntFilter<"HealthReportSelf"> | number
    communityUserId?: StringNullableFilter<"HealthReportSelf"> | string | null
    healthOfficialId?: StringNullableFilter<"HealthReportSelf"> | string | null
    volunteerId?: StringNullableFilter<"HealthReportSelf"> | string | null
    userType?: EnumRoleFilter<"HealthReportSelf"> | $Enums.Role
    symptoms?: StringNullableListFilter<"HealthReportSelf">
    diseasePredicted?: EnumDiseaseFilter<"HealthReportSelf"> | $Enums.Disease
    severity?: FloatFilter<"HealthReportSelf"> | number
    createdAt?: DateTimeFilter<"HealthReportSelf"> | Date | string
    updatedAt?: DateTimeFilter<"HealthReportSelf"> | Date | string
  }

  export type TaskUpsertWithWhereUniqueWithoutHealthOfficialInput = {
    where: TaskWhereUniqueInput
    update: XOR<TaskUpdateWithoutHealthOfficialInput, TaskUncheckedUpdateWithoutHealthOfficialInput>
    create: XOR<TaskCreateWithoutHealthOfficialInput, TaskUncheckedCreateWithoutHealthOfficialInput>
  }

  export type TaskUpdateWithWhereUniqueWithoutHealthOfficialInput = {
    where: TaskWhereUniqueInput
    data: XOR<TaskUpdateWithoutHealthOfficialInput, TaskUncheckedUpdateWithoutHealthOfficialInput>
  }

  export type TaskUpdateManyWithWhereWithoutHealthOfficialInput = {
    where: TaskScalarWhereInput
    data: XOR<TaskUpdateManyMutationInput, TaskUncheckedUpdateManyWithoutHealthOfficialInput>
  }

  export type TaskScalarWhereInput = {
    AND?: TaskScalarWhereInput | TaskScalarWhereInput[]
    OR?: TaskScalarWhereInput[]
    NOT?: TaskScalarWhereInput | TaskScalarWhereInput[]
    id?: IntFilter<"Task"> | number
    name?: StringNullableFilter<"Task"> | string | null
    description?: StringNullableFilter<"Task"> | string | null
    type?: EnumTaskTypeFilter<"Task"> | $Enums.TaskType
    priority?: EnumTaskPriorityFilter<"Task"> | $Enums.TaskPriority
    dateCompleted?: DateTimeNullableFilter<"Task"> | Date | string | null
    status?: EnumTaskStatusFilter<"Task"> | $Enums.TaskStatus
    locationId?: IntFilter<"Task"> | number
    volunteerId?: StringNullableFilter<"Task"> | string | null
    healthOfficialId?: StringFilter<"Task"> | string
    volunteerRequired?: IntFilter<"Task"> | number
    createdAt?: DateTimeFilter<"Task"> | Date | string
    updatedAt?: DateTimeFilter<"Task"> | Date | string
  }

  export type WaterQualityReportUpsertWithWhereUniqueWithoutHealthOfficialInput = {
    where: WaterQualityReportWhereUniqueInput
    update: XOR<WaterQualityReportUpdateWithoutHealthOfficialInput, WaterQualityReportUncheckedUpdateWithoutHealthOfficialInput>
    create: XOR<WaterQualityReportCreateWithoutHealthOfficialInput, WaterQualityReportUncheckedCreateWithoutHealthOfficialInput>
  }

  export type WaterQualityReportUpdateWithWhereUniqueWithoutHealthOfficialInput = {
    where: WaterQualityReportWhereUniqueInput
    data: XOR<WaterQualityReportUpdateWithoutHealthOfficialInput, WaterQualityReportUncheckedUpdateWithoutHealthOfficialInput>
  }

  export type WaterQualityReportUpdateManyWithWhereWithoutHealthOfficialInput = {
    where: WaterQualityReportScalarWhereInput
    data: XOR<WaterQualityReportUpdateManyMutationInput, WaterQualityReportUncheckedUpdateManyWithoutHealthOfficialInput>
  }

  export type WaterQualityReportScalarWhereInput = {
    AND?: WaterQualityReportScalarWhereInput | WaterQualityReportScalarWhereInput[]
    OR?: WaterQualityReportScalarWhereInput[]
    NOT?: WaterQualityReportScalarWhereInput | WaterQualityReportScalarWhereInput[]
    id?: IntFilter<"WaterQualityReport"> | number
    communityUserId?: StringNullableFilter<"WaterQualityReport"> | string | null
    healthOfficialId?: StringNullableFilter<"WaterQualityReport"> | string | null
    volunteerId?: StringNullableFilter<"WaterQualityReport"> | string | null
    userType?: EnumRoleFilter<"WaterQualityReport"> | $Enums.Role
    turbidity?: FloatFilter<"WaterQualityReport"> | number
    phLevel?: FloatFilter<"WaterQualityReport"> | number
    hardness?: FloatFilter<"WaterQualityReport"> | number
    tds?: FloatFilter<"WaterQualityReport"> | number
    chloramines?: FloatFilter<"WaterQualityReport"> | number
    suflates?: FloatFilter<"WaterQualityReport"> | number
    conductivity?: FloatFilter<"WaterQualityReport"> | number
    organicCarbon?: FloatFilter<"WaterQualityReport"> | number
    trihalomethanes?: FloatFilter<"WaterQualityReport"> | number
    waterTaste?: EnumWaterTasteFilter<"WaterQualityReport"> | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFilter<"WaterQualityReport"> | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFilter<"WaterQualityReport"> | $Enums.WaterSource
    qualityPredicted?: FloatFilter<"WaterQualityReport"> | number
    deviceId?: IntFilter<"WaterQualityReport"> | number
    locationId?: IntFilter<"WaterQualityReport"> | number
    status?: EnumReportStatusFilter<"WaterQualityReport"> | $Enums.ReportStatus
    createdAt?: DateTimeFilter<"WaterQualityReport"> | Date | string
  }

  export type TaskCreateWithoutVolunteerInput = {
    name?: string | null
    description?: string | null
    type: $Enums.TaskType
    priority?: $Enums.TaskPriority
    dateCompleted?: Date | string | null
    status?: $Enums.TaskStatus
    volunteerRequired: number
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutTasksInput
    healthOfficial: HealthOfficialCreateNestedOneWithoutTasksInput
  }

  export type TaskUncheckedCreateWithoutVolunteerInput = {
    id?: number
    name?: string | null
    description?: string | null
    type: $Enums.TaskType
    priority?: $Enums.TaskPriority
    dateCompleted?: Date | string | null
    status?: $Enums.TaskStatus
    locationId: number
    healthOfficialId: string
    volunteerRequired: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TaskCreateOrConnectWithoutVolunteerInput = {
    where: TaskWhereUniqueInput
    create: XOR<TaskCreateWithoutVolunteerInput, TaskUncheckedCreateWithoutVolunteerInput>
  }

  export type TaskCreateManyVolunteerInputEnvelope = {
    data: TaskCreateManyVolunteerInput | TaskCreateManyVolunteerInput[]
    skipDuplicates?: boolean
  }

  export type HealthReportSelfCreateWithoutVolunteerInput = {
    userType: $Enums.Role
    symptoms?: HealthReportSelfCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    createdAt?: Date | string
    updatedAt?: Date | string
    healthOfficial?: HealthOfficialCreateNestedOneWithoutReportsInput
    communityUser?: CommunityUserCreateNestedOneWithoutReportsInput
  }

  export type HealthReportSelfUncheckedCreateWithoutVolunteerInput = {
    id?: number
    communityUserId?: string | null
    healthOfficialId?: string | null
    userType: $Enums.Role
    symptoms?: HealthReportSelfCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type HealthReportSelfCreateOrConnectWithoutVolunteerInput = {
    where: HealthReportSelfWhereUniqueInput
    create: XOR<HealthReportSelfCreateWithoutVolunteerInput, HealthReportSelfUncheckedCreateWithoutVolunteerInput>
  }

  export type HealthReportSelfCreateManyVolunteerInputEnvelope = {
    data: HealthReportSelfCreateManyVolunteerInput | HealthReportSelfCreateManyVolunteerInput[]
    skipDuplicates?: boolean
  }

  export type HealthReportOthersCreateWithoutReporterInput = {
    patientName: string
    patientAge: number
    patientGender: $Enums.Gender
    patientPhone: string
    symptoms?: HealthReportOthersCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    patientLocation: LocationCreateNestedOneWithoutHealthReportOthersInput
  }

  export type HealthReportOthersUncheckedCreateWithoutReporterInput = {
    id?: number
    patientName: string
    patientAge: number
    patientGender: $Enums.Gender
    patientPhone: string
    patientLocationId: number
    symptoms?: HealthReportOthersCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type HealthReportOthersCreateOrConnectWithoutReporterInput = {
    where: HealthReportOthersWhereUniqueInput
    create: XOR<HealthReportOthersCreateWithoutReporterInput, HealthReportOthersUncheckedCreateWithoutReporterInput>
  }

  export type HealthReportOthersCreateManyReporterInputEnvelope = {
    data: HealthReportOthersCreateManyReporterInput | HealthReportOthersCreateManyReporterInput[]
    skipDuplicates?: boolean
  }

  export type WaterQualityReportCreateWithoutVolunteerInput = {
    userType: $Enums.Role
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: $Enums.WaterTaste
    waterLooks: $Enums.WaterLooks
    waterSource: $Enums.WaterSource
    qualityPredicted: number
    deviceId: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
    location: LocationCreateNestedOneWithoutWaterQualityReportInput
    healthOfficial?: HealthOfficialCreateNestedOneWithoutWaterQualityReportsInput
    communityUser?: CommunityUserCreateNestedOneWithoutWaterQualityReportsInput
  }

  export type WaterQualityReportUncheckedCreateWithoutVolunteerInput = {
    id?: number
    communityUserId?: string | null
    healthOfficialId?: string | null
    userType: $Enums.Role
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: $Enums.WaterTaste
    waterLooks: $Enums.WaterLooks
    waterSource: $Enums.WaterSource
    qualityPredicted: number
    deviceId: number
    locationId: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
  }

  export type WaterQualityReportCreateOrConnectWithoutVolunteerInput = {
    where: WaterQualityReportWhereUniqueInput
    create: XOR<WaterQualityReportCreateWithoutVolunteerInput, WaterQualityReportUncheckedCreateWithoutVolunteerInput>
  }

  export type WaterQualityReportCreateManyVolunteerInputEnvelope = {
    data: WaterQualityReportCreateManyVolunteerInput | WaterQualityReportCreateManyVolunteerInput[]
    skipDuplicates?: boolean
  }

  export type LocationUpdateToOneWithWhereWithoutVolunteersInput = {
    where?: LocationWhereInput
    data: XOR<LocationUpdateWithoutVolunteersInput, LocationUncheckedUpdateWithoutVolunteersInput>
  }

  export type LocationUpdateWithoutVolunteersInput = {
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUpdateManyWithoutLocationNestedInput
    cluster?: LocationClusterUpdateOneWithoutLocationsNestedInput
    healthOfficials?: HealthOfficialUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUpdateManyWithoutHospitalLocationNestedInput
    communityUsers?: CommunityUserUpdateManyWithoutLocationNestedInput
    admins?: AdminUpdateManyWithoutLocationNestedInput
    tasks?: TaskUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUpdateManyWithoutPatientLocationNestedInput
  }

  export type LocationUncheckedUpdateWithoutVolunteersInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    clusterId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUncheckedUpdateManyWithoutLocationNestedInput
    healthOfficials?: HealthOfficialUncheckedUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUncheckedUpdateManyWithoutHospitalLocationNestedInput
    communityUsers?: CommunityUserUncheckedUpdateManyWithoutLocationNestedInput
    admins?: AdminUncheckedUpdateManyWithoutLocationNestedInput
    tasks?: TaskUncheckedUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUncheckedUpdateManyWithoutPatientLocationNestedInput
  }

  export type TaskUpsertWithWhereUniqueWithoutVolunteerInput = {
    where: TaskWhereUniqueInput
    update: XOR<TaskUpdateWithoutVolunteerInput, TaskUncheckedUpdateWithoutVolunteerInput>
    create: XOR<TaskCreateWithoutVolunteerInput, TaskUncheckedCreateWithoutVolunteerInput>
  }

  export type TaskUpdateWithWhereUniqueWithoutVolunteerInput = {
    where: TaskWhereUniqueInput
    data: XOR<TaskUpdateWithoutVolunteerInput, TaskUncheckedUpdateWithoutVolunteerInput>
  }

  export type TaskUpdateManyWithWhereWithoutVolunteerInput = {
    where: TaskScalarWhereInput
    data: XOR<TaskUpdateManyMutationInput, TaskUncheckedUpdateManyWithoutVolunteerInput>
  }

  export type HealthReportSelfUpsertWithWhereUniqueWithoutVolunteerInput = {
    where: HealthReportSelfWhereUniqueInput
    update: XOR<HealthReportSelfUpdateWithoutVolunteerInput, HealthReportSelfUncheckedUpdateWithoutVolunteerInput>
    create: XOR<HealthReportSelfCreateWithoutVolunteerInput, HealthReportSelfUncheckedCreateWithoutVolunteerInput>
  }

  export type HealthReportSelfUpdateWithWhereUniqueWithoutVolunteerInput = {
    where: HealthReportSelfWhereUniqueInput
    data: XOR<HealthReportSelfUpdateWithoutVolunteerInput, HealthReportSelfUncheckedUpdateWithoutVolunteerInput>
  }

  export type HealthReportSelfUpdateManyWithWhereWithoutVolunteerInput = {
    where: HealthReportSelfScalarWhereInput
    data: XOR<HealthReportSelfUpdateManyMutationInput, HealthReportSelfUncheckedUpdateManyWithoutVolunteerInput>
  }

  export type HealthReportOthersUpsertWithWhereUniqueWithoutReporterInput = {
    where: HealthReportOthersWhereUniqueInput
    update: XOR<HealthReportOthersUpdateWithoutReporterInput, HealthReportOthersUncheckedUpdateWithoutReporterInput>
    create: XOR<HealthReportOthersCreateWithoutReporterInput, HealthReportOthersUncheckedCreateWithoutReporterInput>
  }

  export type HealthReportOthersUpdateWithWhereUniqueWithoutReporterInput = {
    where: HealthReportOthersWhereUniqueInput
    data: XOR<HealthReportOthersUpdateWithoutReporterInput, HealthReportOthersUncheckedUpdateWithoutReporterInput>
  }

  export type HealthReportOthersUpdateManyWithWhereWithoutReporterInput = {
    where: HealthReportOthersScalarWhereInput
    data: XOR<HealthReportOthersUpdateManyMutationInput, HealthReportOthersUncheckedUpdateManyWithoutReporterInput>
  }

  export type HealthReportOthersScalarWhereInput = {
    AND?: HealthReportOthersScalarWhereInput | HealthReportOthersScalarWhereInput[]
    OR?: HealthReportOthersScalarWhereInput[]
    NOT?: HealthReportOthersScalarWhereInput | HealthReportOthersScalarWhereInput[]
    id?: IntFilter<"HealthReportOthers"> | number
    reporterId?: StringFilter<"HealthReportOthers"> | string
    patientName?: StringFilter<"HealthReportOthers"> | string
    patientAge?: IntFilter<"HealthReportOthers"> | number
    patientGender?: EnumGenderFilter<"HealthReportOthers"> | $Enums.Gender
    patientPhone?: StringFilter<"HealthReportOthers"> | string
    patientLocationId?: IntFilter<"HealthReportOthers"> | number
    symptoms?: StringNullableListFilter<"HealthReportOthers">
    diseasePredicted?: EnumDiseaseFilter<"HealthReportOthers"> | $Enums.Disease
    severity?: FloatFilter<"HealthReportOthers"> | number
    status?: EnumReportStatusFilter<"HealthReportOthers"> | $Enums.ReportStatus
    createdAt?: DateTimeFilter<"HealthReportOthers"> | Date | string
    updatedAt?: DateTimeFilter<"HealthReportOthers"> | Date | string
  }

  export type WaterQualityReportUpsertWithWhereUniqueWithoutVolunteerInput = {
    where: WaterQualityReportWhereUniqueInput
    update: XOR<WaterQualityReportUpdateWithoutVolunteerInput, WaterQualityReportUncheckedUpdateWithoutVolunteerInput>
    create: XOR<WaterQualityReportCreateWithoutVolunteerInput, WaterQualityReportUncheckedCreateWithoutVolunteerInput>
  }

  export type WaterQualityReportUpdateWithWhereUniqueWithoutVolunteerInput = {
    where: WaterQualityReportWhereUniqueInput
    data: XOR<WaterQualityReportUpdateWithoutVolunteerInput, WaterQualityReportUncheckedUpdateWithoutVolunteerInput>
  }

  export type WaterQualityReportUpdateManyWithWhereWithoutVolunteerInput = {
    where: WaterQualityReportScalarWhereInput
    data: XOR<WaterQualityReportUpdateManyMutationInput, WaterQualityReportUncheckedUpdateManyWithoutVolunteerInput>
  }

  export type HealthReportSelfCreateWithoutCommunityUserInput = {
    userType: $Enums.Role
    symptoms?: HealthReportSelfCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    createdAt?: Date | string
    updatedAt?: Date | string
    healthOfficial?: HealthOfficialCreateNestedOneWithoutReportsInput
    volunteer?: VolunteerCreateNestedOneWithoutReportsInput
  }

  export type HealthReportSelfUncheckedCreateWithoutCommunityUserInput = {
    id?: number
    healthOfficialId?: string | null
    volunteerId?: string | null
    userType: $Enums.Role
    symptoms?: HealthReportSelfCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type HealthReportSelfCreateOrConnectWithoutCommunityUserInput = {
    where: HealthReportSelfWhereUniqueInput
    create: XOR<HealthReportSelfCreateWithoutCommunityUserInput, HealthReportSelfUncheckedCreateWithoutCommunityUserInput>
  }

  export type HealthReportSelfCreateManyCommunityUserInputEnvelope = {
    data: HealthReportSelfCreateManyCommunityUserInput | HealthReportSelfCreateManyCommunityUserInput[]
    skipDuplicates?: boolean
  }

  export type WaterQualityReportCreateWithoutCommunityUserInput = {
    userType: $Enums.Role
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: $Enums.WaterTaste
    waterLooks: $Enums.WaterLooks
    waterSource: $Enums.WaterSource
    qualityPredicted: number
    deviceId: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
    location: LocationCreateNestedOneWithoutWaterQualityReportInput
    volunteer?: VolunteerCreateNestedOneWithoutWaterQualityReportsInput
    healthOfficial?: HealthOfficialCreateNestedOneWithoutWaterQualityReportsInput
  }

  export type WaterQualityReportUncheckedCreateWithoutCommunityUserInput = {
    id?: number
    healthOfficialId?: string | null
    volunteerId?: string | null
    userType: $Enums.Role
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: $Enums.WaterTaste
    waterLooks: $Enums.WaterLooks
    waterSource: $Enums.WaterSource
    qualityPredicted: number
    deviceId: number
    locationId: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
  }

  export type WaterQualityReportCreateOrConnectWithoutCommunityUserInput = {
    where: WaterQualityReportWhereUniqueInput
    create: XOR<WaterQualityReportCreateWithoutCommunityUserInput, WaterQualityReportUncheckedCreateWithoutCommunityUserInput>
  }

  export type WaterQualityReportCreateManyCommunityUserInputEnvelope = {
    data: WaterQualityReportCreateManyCommunityUserInput | WaterQualityReportCreateManyCommunityUserInput[]
    skipDuplicates?: boolean
  }

  export type LocationUpdateToOneWithWhereWithoutCommunityUsersInput = {
    where?: LocationWhereInput
    data: XOR<LocationUpdateWithoutCommunityUsersInput, LocationUncheckedUpdateWithoutCommunityUsersInput>
  }

  export type LocationUpdateWithoutCommunityUsersInput = {
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUpdateManyWithoutLocationNestedInput
    cluster?: LocationClusterUpdateOneWithoutLocationsNestedInput
    healthOfficials?: HealthOfficialUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUpdateManyWithoutHospitalLocationNestedInput
    volunteers?: VolunteerUpdateManyWithoutLocationNestedInput
    admins?: AdminUpdateManyWithoutLocationNestedInput
    tasks?: TaskUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUpdateManyWithoutPatientLocationNestedInput
  }

  export type LocationUncheckedUpdateWithoutCommunityUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    clusterId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUncheckedUpdateManyWithoutLocationNestedInput
    healthOfficials?: HealthOfficialUncheckedUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUncheckedUpdateManyWithoutHospitalLocationNestedInput
    volunteers?: VolunteerUncheckedUpdateManyWithoutLocationNestedInput
    admins?: AdminUncheckedUpdateManyWithoutLocationNestedInput
    tasks?: TaskUncheckedUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUncheckedUpdateManyWithoutPatientLocationNestedInput
  }

  export type HealthReportSelfUpsertWithWhereUniqueWithoutCommunityUserInput = {
    where: HealthReportSelfWhereUniqueInput
    update: XOR<HealthReportSelfUpdateWithoutCommunityUserInput, HealthReportSelfUncheckedUpdateWithoutCommunityUserInput>
    create: XOR<HealthReportSelfCreateWithoutCommunityUserInput, HealthReportSelfUncheckedCreateWithoutCommunityUserInput>
  }

  export type HealthReportSelfUpdateWithWhereUniqueWithoutCommunityUserInput = {
    where: HealthReportSelfWhereUniqueInput
    data: XOR<HealthReportSelfUpdateWithoutCommunityUserInput, HealthReportSelfUncheckedUpdateWithoutCommunityUserInput>
  }

  export type HealthReportSelfUpdateManyWithWhereWithoutCommunityUserInput = {
    where: HealthReportSelfScalarWhereInput
    data: XOR<HealthReportSelfUpdateManyMutationInput, HealthReportSelfUncheckedUpdateManyWithoutCommunityUserInput>
  }

  export type WaterQualityReportUpsertWithWhereUniqueWithoutCommunityUserInput = {
    where: WaterQualityReportWhereUniqueInput
    update: XOR<WaterQualityReportUpdateWithoutCommunityUserInput, WaterQualityReportUncheckedUpdateWithoutCommunityUserInput>
    create: XOR<WaterQualityReportCreateWithoutCommunityUserInput, WaterQualityReportUncheckedCreateWithoutCommunityUserInput>
  }

  export type WaterQualityReportUpdateWithWhereUniqueWithoutCommunityUserInput = {
    where: WaterQualityReportWhereUniqueInput
    data: XOR<WaterQualityReportUpdateWithoutCommunityUserInput, WaterQualityReportUncheckedUpdateWithoutCommunityUserInput>
  }

  export type WaterQualityReportUpdateManyWithWhereWithoutCommunityUserInput = {
    where: WaterQualityReportScalarWhereInput
    data: XOR<WaterQualityReportUpdateManyMutationInput, WaterQualityReportUncheckedUpdateManyWithoutCommunityUserInput>
  }

  export type LocationUpdateToOneWithWhereWithoutAdminsInput = {
    where?: LocationWhereInput
    data: XOR<LocationUpdateWithoutAdminsInput, LocationUncheckedUpdateWithoutAdminsInput>
  }

  export type LocationUpdateWithoutAdminsInput = {
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUpdateManyWithoutLocationNestedInput
    cluster?: LocationClusterUpdateOneWithoutLocationsNestedInput
    healthOfficials?: HealthOfficialUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUpdateManyWithoutHospitalLocationNestedInput
    volunteers?: VolunteerUpdateManyWithoutLocationNestedInput
    communityUsers?: CommunityUserUpdateManyWithoutLocationNestedInput
    tasks?: TaskUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUpdateManyWithoutPatientLocationNestedInput
  }

  export type LocationUncheckedUpdateWithoutAdminsInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    clusterId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUncheckedUpdateManyWithoutLocationNestedInput
    healthOfficials?: HealthOfficialUncheckedUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUncheckedUpdateManyWithoutHospitalLocationNestedInput
    volunteers?: VolunteerUncheckedUpdateManyWithoutLocationNestedInput
    communityUsers?: CommunityUserUncheckedUpdateManyWithoutLocationNestedInput
    tasks?: TaskUncheckedUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUncheckedUpdateManyWithoutPatientLocationNestedInput
  }

  export type HealthOfficialCreateWithoutReportsInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    abhaId?: string | null
    age?: number | null
    licenseNumber?: string | null
    hospitalName?: string | null
    bedsAvailable?: number | null
    specialization?: HealthOfficialCreatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: number | null
    emergencyContact?: string | null
    emergencyWardsAvailable?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutHealthOfficialsInput
    hospitalLocation?: LocationCreateNestedOneWithoutHospitalHealthOfficialsInput
    tasks?: TaskCreateNestedManyWithoutHealthOfficialInput
    waterQualityReports?: WaterQualityReportCreateNestedManyWithoutHealthOfficialInput
  }

  export type HealthOfficialUncheckedCreateWithoutReportsInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    abhaId?: string | null
    age?: number | null
    locationId: number
    licenseNumber?: string | null
    hospitalName?: string | null
    hospitalLocationId?: number | null
    bedsAvailable?: number | null
    specialization?: HealthOfficialCreatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: number | null
    emergencyContact?: string | null
    emergencyWardsAvailable?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    tasks?: TaskUncheckedCreateNestedManyWithoutHealthOfficialInput
    waterQualityReports?: WaterQualityReportUncheckedCreateNestedManyWithoutHealthOfficialInput
  }

  export type HealthOfficialCreateOrConnectWithoutReportsInput = {
    where: HealthOfficialWhereUniqueInput
    create: XOR<HealthOfficialCreateWithoutReportsInput, HealthOfficialUncheckedCreateWithoutReportsInput>
  }

  export type VolunteerCreateWithoutReportsInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    activeAssignments?: number
    tasksCompleted?: number
    peopleHelped?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutVolunteersInput
    tasks?: TaskCreateNestedManyWithoutVolunteerInput
    healthReportOthers?: HealthReportOthersCreateNestedManyWithoutReporterInput
    waterQualityReports?: WaterQualityReportCreateNestedManyWithoutVolunteerInput
  }

  export type VolunteerUncheckedCreateWithoutReportsInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    locationId: number
    activeAssignments?: number
    tasksCompleted?: number
    peopleHelped?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    tasks?: TaskUncheckedCreateNestedManyWithoutVolunteerInput
    healthReportOthers?: HealthReportOthersUncheckedCreateNestedManyWithoutReporterInput
    waterQualityReports?: WaterQualityReportUncheckedCreateNestedManyWithoutVolunteerInput
  }

  export type VolunteerCreateOrConnectWithoutReportsInput = {
    where: VolunteerWhereUniqueInput
    create: XOR<VolunteerCreateWithoutReportsInput, VolunteerUncheckedCreateWithoutReportsInput>
  }

  export type CommunityUserCreateWithoutReportsInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutCommunityUsersInput
    waterQualityReports?: WaterQualityReportCreateNestedManyWithoutCommunityUserInput
  }

  export type CommunityUserUncheckedCreateWithoutReportsInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    locationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    waterQualityReports?: WaterQualityReportUncheckedCreateNestedManyWithoutCommunityUserInput
  }

  export type CommunityUserCreateOrConnectWithoutReportsInput = {
    where: CommunityUserWhereUniqueInput
    create: XOR<CommunityUserCreateWithoutReportsInput, CommunityUserUncheckedCreateWithoutReportsInput>
  }

  export type HealthOfficialUpsertWithoutReportsInput = {
    update: XOR<HealthOfficialUpdateWithoutReportsInput, HealthOfficialUncheckedUpdateWithoutReportsInput>
    create: XOR<HealthOfficialCreateWithoutReportsInput, HealthOfficialUncheckedCreateWithoutReportsInput>
    where?: HealthOfficialWhereInput
  }

  export type HealthOfficialUpdateToOneWithWhereWithoutReportsInput = {
    where?: HealthOfficialWhereInput
    data: XOR<HealthOfficialUpdateWithoutReportsInput, HealthOfficialUncheckedUpdateWithoutReportsInput>
  }

  export type HealthOfficialUpdateWithoutReportsInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: NullableIntFieldUpdateOperationsInput | number | null
    licenseNumber?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalName?: NullableStringFieldUpdateOperationsInput | string | null
    bedsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    specialization?: HealthOfficialUpdatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    emergencyContact?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyWardsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutHealthOfficialsNestedInput
    hospitalLocation?: LocationUpdateOneWithoutHospitalHealthOfficialsNestedInput
    tasks?: TaskUpdateManyWithoutHealthOfficialNestedInput
    waterQualityReports?: WaterQualityReportUpdateManyWithoutHealthOfficialNestedInput
  }

  export type HealthOfficialUncheckedUpdateWithoutReportsInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    licenseNumber?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalName?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalLocationId?: NullableIntFieldUpdateOperationsInput | number | null
    bedsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    specialization?: HealthOfficialUpdatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    emergencyContact?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyWardsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tasks?: TaskUncheckedUpdateManyWithoutHealthOfficialNestedInput
    waterQualityReports?: WaterQualityReportUncheckedUpdateManyWithoutHealthOfficialNestedInput
  }

  export type VolunteerUpsertWithoutReportsInput = {
    update: XOR<VolunteerUpdateWithoutReportsInput, VolunteerUncheckedUpdateWithoutReportsInput>
    create: XOR<VolunteerCreateWithoutReportsInput, VolunteerUncheckedCreateWithoutReportsInput>
    where?: VolunteerWhereInput
  }

  export type VolunteerUpdateToOneWithWhereWithoutReportsInput = {
    where?: VolunteerWhereInput
    data: XOR<VolunteerUpdateWithoutReportsInput, VolunteerUncheckedUpdateWithoutReportsInput>
  }

  export type VolunteerUpdateWithoutReportsInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    activeAssignments?: IntFieldUpdateOperationsInput | number
    tasksCompleted?: IntFieldUpdateOperationsInput | number
    peopleHelped?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutVolunteersNestedInput
    tasks?: TaskUpdateManyWithoutVolunteerNestedInput
    healthReportOthers?: HealthReportOthersUpdateManyWithoutReporterNestedInput
    waterQualityReports?: WaterQualityReportUpdateManyWithoutVolunteerNestedInput
  }

  export type VolunteerUncheckedUpdateWithoutReportsInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    activeAssignments?: IntFieldUpdateOperationsInput | number
    tasksCompleted?: IntFieldUpdateOperationsInput | number
    peopleHelped?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tasks?: TaskUncheckedUpdateManyWithoutVolunteerNestedInput
    healthReportOthers?: HealthReportOthersUncheckedUpdateManyWithoutReporterNestedInput
    waterQualityReports?: WaterQualityReportUncheckedUpdateManyWithoutVolunteerNestedInput
  }

  export type CommunityUserUpsertWithoutReportsInput = {
    update: XOR<CommunityUserUpdateWithoutReportsInput, CommunityUserUncheckedUpdateWithoutReportsInput>
    create: XOR<CommunityUserCreateWithoutReportsInput, CommunityUserUncheckedCreateWithoutReportsInput>
    where?: CommunityUserWhereInput
  }

  export type CommunityUserUpdateToOneWithWhereWithoutReportsInput = {
    where?: CommunityUserWhereInput
    data: XOR<CommunityUserUpdateWithoutReportsInput, CommunityUserUncheckedUpdateWithoutReportsInput>
  }

  export type CommunityUserUpdateWithoutReportsInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutCommunityUsersNestedInput
    waterQualityReports?: WaterQualityReportUpdateManyWithoutCommunityUserNestedInput
  }

  export type CommunityUserUncheckedUpdateWithoutReportsInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    waterQualityReports?: WaterQualityReportUncheckedUpdateManyWithoutCommunityUserNestedInput
  }

  export type VolunteerCreateWithoutHealthReportOthersInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    activeAssignments?: number
    tasksCompleted?: number
    peopleHelped?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutVolunteersInput
    tasks?: TaskCreateNestedManyWithoutVolunteerInput
    reports?: HealthReportSelfCreateNestedManyWithoutVolunteerInput
    waterQualityReports?: WaterQualityReportCreateNestedManyWithoutVolunteerInput
  }

  export type VolunteerUncheckedCreateWithoutHealthReportOthersInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    locationId: number
    activeAssignments?: number
    tasksCompleted?: number
    peopleHelped?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    tasks?: TaskUncheckedCreateNestedManyWithoutVolunteerInput
    reports?: HealthReportSelfUncheckedCreateNestedManyWithoutVolunteerInput
    waterQualityReports?: WaterQualityReportUncheckedCreateNestedManyWithoutVolunteerInput
  }

  export type VolunteerCreateOrConnectWithoutHealthReportOthersInput = {
    where: VolunteerWhereUniqueInput
    create: XOR<VolunteerCreateWithoutHealthReportOthersInput, VolunteerUncheckedCreateWithoutHealthReportOthersInput>
  }

  export type VolunteerUpsertWithoutHealthReportOthersInput = {
    update: XOR<VolunteerUpdateWithoutHealthReportOthersInput, VolunteerUncheckedUpdateWithoutHealthReportOthersInput>
    create: XOR<VolunteerCreateWithoutHealthReportOthersInput, VolunteerUncheckedCreateWithoutHealthReportOthersInput>
    where?: VolunteerWhereInput
  }

  export type VolunteerUpdateToOneWithWhereWithoutHealthReportOthersInput = {
    where?: VolunteerWhereInput
    data: XOR<VolunteerUpdateWithoutHealthReportOthersInput, VolunteerUncheckedUpdateWithoutHealthReportOthersInput>
  }

  export type VolunteerUpdateWithoutHealthReportOthersInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    activeAssignments?: IntFieldUpdateOperationsInput | number
    tasksCompleted?: IntFieldUpdateOperationsInput | number
    peopleHelped?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutVolunteersNestedInput
    tasks?: TaskUpdateManyWithoutVolunteerNestedInput
    reports?: HealthReportSelfUpdateManyWithoutVolunteerNestedInput
    waterQualityReports?: WaterQualityReportUpdateManyWithoutVolunteerNestedInput
  }

  export type VolunteerUncheckedUpdateWithoutHealthReportOthersInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    activeAssignments?: IntFieldUpdateOperationsInput | number
    tasksCompleted?: IntFieldUpdateOperationsInput | number
    peopleHelped?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tasks?: TaskUncheckedUpdateManyWithoutVolunteerNestedInput
    reports?: HealthReportSelfUncheckedUpdateManyWithoutVolunteerNestedInput
    waterQualityReports?: WaterQualityReportUncheckedUpdateManyWithoutVolunteerNestedInput
  }

  export type LocationUpdateToOneWithWhereWithoutHealthReportOthersInput = {
    where?: LocationWhereInput
    data: XOR<LocationUpdateWithoutHealthReportOthersInput, LocationUncheckedUpdateWithoutHealthReportOthersInput>
  }

  export type LocationUpdateWithoutHealthReportOthersInput = {
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUpdateManyWithoutLocationNestedInput
    cluster?: LocationClusterUpdateOneWithoutLocationsNestedInput
    healthOfficials?: HealthOfficialUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUpdateManyWithoutHospitalLocationNestedInput
    volunteers?: VolunteerUpdateManyWithoutLocationNestedInput
    communityUsers?: CommunityUserUpdateManyWithoutLocationNestedInput
    admins?: AdminUpdateManyWithoutLocationNestedInput
    tasks?: TaskUpdateManyWithoutLocationNestedInput
  }

  export type LocationUncheckedUpdateWithoutHealthReportOthersInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    clusterId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUncheckedUpdateManyWithoutLocationNestedInput
    healthOfficials?: HealthOfficialUncheckedUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUncheckedUpdateManyWithoutHospitalLocationNestedInput
    volunteers?: VolunteerUncheckedUpdateManyWithoutLocationNestedInput
    communityUsers?: CommunityUserUncheckedUpdateManyWithoutLocationNestedInput
    admins?: AdminUncheckedUpdateManyWithoutLocationNestedInput
    tasks?: TaskUncheckedUpdateManyWithoutLocationNestedInput
  }

  export type VolunteerCreateWithoutTasksInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    activeAssignments?: number
    tasksCompleted?: number
    peopleHelped?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutVolunteersInput
    reports?: HealthReportSelfCreateNestedManyWithoutVolunteerInput
    healthReportOthers?: HealthReportOthersCreateNestedManyWithoutReporterInput
    waterQualityReports?: WaterQualityReportCreateNestedManyWithoutVolunteerInput
  }

  export type VolunteerUncheckedCreateWithoutTasksInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    locationId: number
    activeAssignments?: number
    tasksCompleted?: number
    peopleHelped?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportSelfUncheckedCreateNestedManyWithoutVolunteerInput
    healthReportOthers?: HealthReportOthersUncheckedCreateNestedManyWithoutReporterInput
    waterQualityReports?: WaterQualityReportUncheckedCreateNestedManyWithoutVolunteerInput
  }

  export type VolunteerCreateOrConnectWithoutTasksInput = {
    where: VolunteerWhereUniqueInput
    create: XOR<VolunteerCreateWithoutTasksInput, VolunteerUncheckedCreateWithoutTasksInput>
  }

  export type HealthOfficialCreateWithoutTasksInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    abhaId?: string | null
    age?: number | null
    licenseNumber?: string | null
    hospitalName?: string | null
    bedsAvailable?: number | null
    specialization?: HealthOfficialCreatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: number | null
    emergencyContact?: string | null
    emergencyWardsAvailable?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutHealthOfficialsInput
    hospitalLocation?: LocationCreateNestedOneWithoutHospitalHealthOfficialsInput
    reports?: HealthReportSelfCreateNestedManyWithoutHealthOfficialInput
    waterQualityReports?: WaterQualityReportCreateNestedManyWithoutHealthOfficialInput
  }

  export type HealthOfficialUncheckedCreateWithoutTasksInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    abhaId?: string | null
    age?: number | null
    locationId: number
    licenseNumber?: string | null
    hospitalName?: string | null
    hospitalLocationId?: number | null
    bedsAvailable?: number | null
    specialization?: HealthOfficialCreatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: number | null
    emergencyContact?: string | null
    emergencyWardsAvailable?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportSelfUncheckedCreateNestedManyWithoutHealthOfficialInput
    waterQualityReports?: WaterQualityReportUncheckedCreateNestedManyWithoutHealthOfficialInput
  }

  export type HealthOfficialCreateOrConnectWithoutTasksInput = {
    where: HealthOfficialWhereUniqueInput
    create: XOR<HealthOfficialCreateWithoutTasksInput, HealthOfficialUncheckedCreateWithoutTasksInput>
  }

  export type LocationUpdateToOneWithWhereWithoutTasksInput = {
    where?: LocationWhereInput
    data: XOR<LocationUpdateWithoutTasksInput, LocationUncheckedUpdateWithoutTasksInput>
  }

  export type LocationUpdateWithoutTasksInput = {
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUpdateManyWithoutLocationNestedInput
    cluster?: LocationClusterUpdateOneWithoutLocationsNestedInput
    healthOfficials?: HealthOfficialUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUpdateManyWithoutHospitalLocationNestedInput
    volunteers?: VolunteerUpdateManyWithoutLocationNestedInput
    communityUsers?: CommunityUserUpdateManyWithoutLocationNestedInput
    admins?: AdminUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUpdateManyWithoutPatientLocationNestedInput
  }

  export type LocationUncheckedUpdateWithoutTasksInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    clusterId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUncheckedUpdateManyWithoutLocationNestedInput
    healthOfficials?: HealthOfficialUncheckedUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUncheckedUpdateManyWithoutHospitalLocationNestedInput
    volunteers?: VolunteerUncheckedUpdateManyWithoutLocationNestedInput
    communityUsers?: CommunityUserUncheckedUpdateManyWithoutLocationNestedInput
    admins?: AdminUncheckedUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUncheckedUpdateManyWithoutPatientLocationNestedInput
  }

  export type VolunteerUpsertWithoutTasksInput = {
    update: XOR<VolunteerUpdateWithoutTasksInput, VolunteerUncheckedUpdateWithoutTasksInput>
    create: XOR<VolunteerCreateWithoutTasksInput, VolunteerUncheckedCreateWithoutTasksInput>
    where?: VolunteerWhereInput
  }

  export type VolunteerUpdateToOneWithWhereWithoutTasksInput = {
    where?: VolunteerWhereInput
    data: XOR<VolunteerUpdateWithoutTasksInput, VolunteerUncheckedUpdateWithoutTasksInput>
  }

  export type VolunteerUpdateWithoutTasksInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    activeAssignments?: IntFieldUpdateOperationsInput | number
    tasksCompleted?: IntFieldUpdateOperationsInput | number
    peopleHelped?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutVolunteersNestedInput
    reports?: HealthReportSelfUpdateManyWithoutVolunteerNestedInput
    healthReportOthers?: HealthReportOthersUpdateManyWithoutReporterNestedInput
    waterQualityReports?: WaterQualityReportUpdateManyWithoutVolunteerNestedInput
  }

  export type VolunteerUncheckedUpdateWithoutTasksInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    activeAssignments?: IntFieldUpdateOperationsInput | number
    tasksCompleted?: IntFieldUpdateOperationsInput | number
    peopleHelped?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportSelfUncheckedUpdateManyWithoutVolunteerNestedInput
    healthReportOthers?: HealthReportOthersUncheckedUpdateManyWithoutReporterNestedInput
    waterQualityReports?: WaterQualityReportUncheckedUpdateManyWithoutVolunteerNestedInput
  }

  export type HealthOfficialUpsertWithoutTasksInput = {
    update: XOR<HealthOfficialUpdateWithoutTasksInput, HealthOfficialUncheckedUpdateWithoutTasksInput>
    create: XOR<HealthOfficialCreateWithoutTasksInput, HealthOfficialUncheckedCreateWithoutTasksInput>
    where?: HealthOfficialWhereInput
  }

  export type HealthOfficialUpdateToOneWithWhereWithoutTasksInput = {
    where?: HealthOfficialWhereInput
    data: XOR<HealthOfficialUpdateWithoutTasksInput, HealthOfficialUncheckedUpdateWithoutTasksInput>
  }

  export type HealthOfficialUpdateWithoutTasksInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: NullableIntFieldUpdateOperationsInput | number | null
    licenseNumber?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalName?: NullableStringFieldUpdateOperationsInput | string | null
    bedsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    specialization?: HealthOfficialUpdatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    emergencyContact?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyWardsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutHealthOfficialsNestedInput
    hospitalLocation?: LocationUpdateOneWithoutHospitalHealthOfficialsNestedInput
    reports?: HealthReportSelfUpdateManyWithoutHealthOfficialNestedInput
    waterQualityReports?: WaterQualityReportUpdateManyWithoutHealthOfficialNestedInput
  }

  export type HealthOfficialUncheckedUpdateWithoutTasksInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    licenseNumber?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalName?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalLocationId?: NullableIntFieldUpdateOperationsInput | number | null
    bedsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    specialization?: HealthOfficialUpdatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    emergencyContact?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyWardsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportSelfUncheckedUpdateManyWithoutHealthOfficialNestedInput
    waterQualityReports?: WaterQualityReportUncheckedUpdateManyWithoutHealthOfficialNestedInput
  }

  export type WaterQualityReportCreateWithoutLocationInput = {
    userType: $Enums.Role
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: $Enums.WaterTaste
    waterLooks: $Enums.WaterLooks
    waterSource: $Enums.WaterSource
    qualityPredicted: number
    deviceId: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
    volunteer?: VolunteerCreateNestedOneWithoutWaterQualityReportsInput
    healthOfficial?: HealthOfficialCreateNestedOneWithoutWaterQualityReportsInput
    communityUser?: CommunityUserCreateNestedOneWithoutWaterQualityReportsInput
  }

  export type WaterQualityReportUncheckedCreateWithoutLocationInput = {
    id?: number
    communityUserId?: string | null
    healthOfficialId?: string | null
    volunteerId?: string | null
    userType: $Enums.Role
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: $Enums.WaterTaste
    waterLooks: $Enums.WaterLooks
    waterSource: $Enums.WaterSource
    qualityPredicted: number
    deviceId: number
    status: $Enums.ReportStatus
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
    updatedAt?: Date | string
    alerts?: AlertCreateNestedManyWithoutClusterInput
  }

  export type LocationClusterUncheckedCreateWithoutLocationsInput = {
    id?: number
    name: string
    description: string
    createdAt?: Date | string
    updatedAt?: Date | string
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
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    alerts?: AlertUpdateManyWithoutClusterNestedInput
  }

  export type LocationClusterUncheckedUpdateWithoutLocationsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    alerts?: AlertUncheckedUpdateManyWithoutClusterNestedInput
  }

  export type HealthOfficialCreateWithoutLocationInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    abhaId?: string | null
    age?: number | null
    licenseNumber?: string | null
    hospitalName?: string | null
    bedsAvailable?: number | null
    specialization?: HealthOfficialCreatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: number | null
    emergencyContact?: string | null
    emergencyWardsAvailable?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    hospitalLocation?: LocationCreateNestedOneWithoutHospitalHealthOfficialsInput
    reports?: HealthReportSelfCreateNestedManyWithoutHealthOfficialInput
    tasks?: TaskCreateNestedManyWithoutHealthOfficialInput
    waterQualityReports?: WaterQualityReportCreateNestedManyWithoutHealthOfficialInput
  }

  export type HealthOfficialUncheckedCreateWithoutLocationInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    abhaId?: string | null
    age?: number | null
    licenseNumber?: string | null
    hospitalName?: string | null
    hospitalLocationId?: number | null
    bedsAvailable?: number | null
    specialization?: HealthOfficialCreatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: number | null
    emergencyContact?: string | null
    emergencyWardsAvailable?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportSelfUncheckedCreateNestedManyWithoutHealthOfficialInput
    tasks?: TaskUncheckedCreateNestedManyWithoutHealthOfficialInput
    waterQualityReports?: WaterQualityReportUncheckedCreateNestedManyWithoutHealthOfficialInput
  }

  export type HealthOfficialCreateOrConnectWithoutLocationInput = {
    where: HealthOfficialWhereUniqueInput
    create: XOR<HealthOfficialCreateWithoutLocationInput, HealthOfficialUncheckedCreateWithoutLocationInput>
  }

  export type HealthOfficialUpsertWithWhereUniqueWithoutLocationInput = {
    where: HealthOfficialWhereUniqueInput
    update: XOR<HealthOfficialUpdateWithoutLocationInput, HealthOfficialUncheckedUpdateWithoutLocationInput>
    create: XOR<HealthOfficialCreateWithoutLocationInput, HealthOfficialUncheckedCreateWithoutLocationInput>
  }

  export type HealthOfficialCreateManyLocationInputEnvelope = {
    data: HealthOfficialCreateManyLocationInput | HealthOfficialCreateManyLocationInput[]
    skipDuplicates?: boolean
  }

  export type HealthOfficialUpdateWithWhereUniqueWithoutLocationInput = {
    where: HealthOfficialWhereUniqueInput
    data: XOR<HealthOfficialUpdateWithoutLocationInput, HealthOfficialUncheckedUpdateWithoutLocationInput>
  }

  export type HealthOfficialUpdateManyWithWhereWithoutLocationInput = {
    where: HealthOfficialScalarWhereInput
    data: XOR<HealthOfficialUpdateManyMutationInput, HealthOfficialUncheckedUpdateManyWithoutLocationInput>
  }

  export type HealthOfficialScalarWhereInput = {
    AND?: HealthOfficialScalarWhereInput | HealthOfficialScalarWhereInput[]
    OR?: HealthOfficialScalarWhereInput[]
    NOT?: HealthOfficialScalarWhereInput | HealthOfficialScalarWhereInput[]
    id?: IntFilter<"HealthOfficial"> | number
    cognitoId?: StringFilter<"HealthOfficial"> | string
    name?: StringFilter<"HealthOfficial"> | string
    email?: StringFilter<"HealthOfficial"> | string
    role?: EnumRoleFilter<"HealthOfficial"> | $Enums.Role
    phone?: StringFilter<"HealthOfficial"> | string
    abhaId?: StringNullableFilter<"HealthOfficial"> | string | null
    age?: IntNullableFilter<"HealthOfficial"> | number | null
    locationId?: IntFilter<"HealthOfficial"> | number
    licenseNumber?: StringNullableFilter<"HealthOfficial"> | string | null
    hospitalName?: StringNullableFilter<"HealthOfficial"> | string | null
    hospitalLocationId?: IntNullableFilter<"HealthOfficial"> | number | null
    bedsAvailable?: IntNullableFilter<"HealthOfficial"> | number | null
    specialization?: EnumSpecializationNullableListFilter<"HealthOfficial">
    doctorsAvailable?: IntNullableFilter<"HealthOfficial"> | number | null
    emergencyContact?: StringNullableFilter<"HealthOfficial"> | string | null
    emergencyWardsAvailable?: IntNullableFilter<"HealthOfficial"> | number | null
    createdAt?: DateTimeFilter<"HealthOfficial"> | Date | string
    updatedAt?: DateTimeFilter<"HealthOfficial"> | Date | string
  }

  export type HealthOfficialCreateWithoutHospitalLocationInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    abhaId?: string | null
    age?: number | null
    licenseNumber?: string | null
    hospitalName?: string | null
    bedsAvailable?: number | null
    specialization?: HealthOfficialCreatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: number | null
    emergencyContact?: string | null
    emergencyWardsAvailable?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutHealthOfficialsInput
    reports?: HealthReportSelfCreateNestedManyWithoutHealthOfficialInput
    tasks?: TaskCreateNestedManyWithoutHealthOfficialInput
    waterQualityReports?: WaterQualityReportCreateNestedManyWithoutHealthOfficialInput
  }

  export type HealthOfficialUncheckedCreateWithoutHospitalLocationInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    abhaId?: string | null
    age?: number | null
    locationId: number
    licenseNumber?: string | null
    hospitalName?: string | null
    bedsAvailable?: number | null
    specialization?: HealthOfficialCreatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: number | null
    emergencyContact?: string | null
    emergencyWardsAvailable?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportSelfUncheckedCreateNestedManyWithoutHealthOfficialInput
    tasks?: TaskUncheckedCreateNestedManyWithoutHealthOfficialInput
    waterQualityReports?: WaterQualityReportUncheckedCreateNestedManyWithoutHealthOfficialInput
  }

  export type HealthOfficialCreateOrConnectWithoutHospitalLocationInput = {
    where: HealthOfficialWhereUniqueInput
    create: XOR<HealthOfficialCreateWithoutHospitalLocationInput, HealthOfficialUncheckedCreateWithoutHospitalLocationInput>
  }

  export type HealthOfficialUpsertWithWhereUniqueWithoutHospitalLocationInput = {
    where: HealthOfficialWhereUniqueInput
    update: XOR<HealthOfficialUpdateWithoutHospitalLocationInput, HealthOfficialUncheckedUpdateWithoutHospitalLocationInput>
    create: XOR<HealthOfficialCreateWithoutHospitalLocationInput, HealthOfficialUncheckedCreateWithoutHospitalLocationInput>
  }

  export type HealthOfficialCreateManyHospitalLocationInputEnvelope = {
    data: HealthOfficialCreateManyHospitalLocationInput | HealthOfficialCreateManyHospitalLocationInput[]
    skipDuplicates?: boolean
  }

  export type HealthOfficialUpdateWithWhereUniqueWithoutHospitalLocationInput = {
    where: HealthOfficialWhereUniqueInput
    data: XOR<HealthOfficialUpdateWithoutHospitalLocationInput, HealthOfficialUncheckedUpdateWithoutHospitalLocationInput>
  }

  export type HealthOfficialUpdateManyWithWhereWithoutHospitalLocationInput = {
    where: HealthOfficialScalarWhereInput
    data: XOR<HealthOfficialUpdateManyMutationInput, HealthOfficialUncheckedUpdateManyWithoutHospitalLocationInput>
  }

  export type VolunteerCreateWithoutLocationInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    activeAssignments?: number
    tasksCompleted?: number
    peopleHelped?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    tasks?: TaskCreateNestedManyWithoutVolunteerInput
    reports?: HealthReportSelfCreateNestedManyWithoutVolunteerInput
    healthReportOthers?: HealthReportOthersCreateNestedManyWithoutReporterInput
    waterQualityReports?: WaterQualityReportCreateNestedManyWithoutVolunteerInput
  }

  export type VolunteerUncheckedCreateWithoutLocationInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    activeAssignments?: number
    tasksCompleted?: number
    peopleHelped?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    tasks?: TaskUncheckedCreateNestedManyWithoutVolunteerInput
    reports?: HealthReportSelfUncheckedCreateNestedManyWithoutVolunteerInput
    healthReportOthers?: HealthReportOthersUncheckedCreateNestedManyWithoutReporterInput
    waterQualityReports?: WaterQualityReportUncheckedCreateNestedManyWithoutVolunteerInput
  }

  export type VolunteerCreateOrConnectWithoutLocationInput = {
    where: VolunteerWhereUniqueInput
    create: XOR<VolunteerCreateWithoutLocationInput, VolunteerUncheckedCreateWithoutLocationInput>
  }

  export type VolunteerUpsertWithWhereUniqueWithoutLocationInput = {
    where: VolunteerWhereUniqueInput
    update: XOR<VolunteerUpdateWithoutLocationInput, VolunteerUncheckedUpdateWithoutLocationInput>
    create: XOR<VolunteerCreateWithoutLocationInput, VolunteerUncheckedCreateWithoutLocationInput>
  }

  export type VolunteerCreateManyLocationInputEnvelope = {
    data: VolunteerCreateManyLocationInput | VolunteerCreateManyLocationInput[]
    skipDuplicates?: boolean
  }

  export type VolunteerUpdateWithWhereUniqueWithoutLocationInput = {
    where: VolunteerWhereUniqueInput
    data: XOR<VolunteerUpdateWithoutLocationInput, VolunteerUncheckedUpdateWithoutLocationInput>
  }

  export type VolunteerUpdateManyWithWhereWithoutLocationInput = {
    where: VolunteerScalarWhereInput
    data: XOR<VolunteerUpdateManyMutationInput, VolunteerUncheckedUpdateManyWithoutLocationInput>
  }

  export type VolunteerScalarWhereInput = {
    AND?: VolunteerScalarWhereInput | VolunteerScalarWhereInput[]
    OR?: VolunteerScalarWhereInput[]
    NOT?: VolunteerScalarWhereInput | VolunteerScalarWhereInput[]
    id?: IntFilter<"Volunteer"> | number
    cognitoId?: StringFilter<"Volunteer"> | string
    name?: StringFilter<"Volunteer"> | string
    email?: StringFilter<"Volunteer"> | string
    role?: EnumRoleFilter<"Volunteer"> | $Enums.Role
    phone?: StringFilter<"Volunteer"> | string
    age?: IntNullableFilter<"Volunteer"> | number | null
    locationId?: IntFilter<"Volunteer"> | number
    activeAssignments?: IntFilter<"Volunteer"> | number
    tasksCompleted?: IntFilter<"Volunteer"> | number
    peopleHelped?: IntFilter<"Volunteer"> | number
    createdAt?: DateTimeFilter<"Volunteer"> | Date | string
    updatedAt?: DateTimeFilter<"Volunteer"> | Date | string
  }

  export type CommunityUserCreateWithoutLocationInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportSelfCreateNestedManyWithoutCommunityUserInput
    waterQualityReports?: WaterQualityReportCreateNestedManyWithoutCommunityUserInput
  }

  export type CommunityUserUncheckedCreateWithoutLocationInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportSelfUncheckedCreateNestedManyWithoutCommunityUserInput
    waterQualityReports?: WaterQualityReportUncheckedCreateNestedManyWithoutCommunityUserInput
  }

  export type CommunityUserCreateOrConnectWithoutLocationInput = {
    where: CommunityUserWhereUniqueInput
    create: XOR<CommunityUserCreateWithoutLocationInput, CommunityUserUncheckedCreateWithoutLocationInput>
  }

  export type CommunityUserUpsertWithWhereUniqueWithoutLocationInput = {
    where: CommunityUserWhereUniqueInput
    update: XOR<CommunityUserUpdateWithoutLocationInput, CommunityUserUncheckedUpdateWithoutLocationInput>
    create: XOR<CommunityUserCreateWithoutLocationInput, CommunityUserUncheckedCreateWithoutLocationInput>
  }

  export type CommunityUserCreateManyLocationInputEnvelope = {
    data: CommunityUserCreateManyLocationInput | CommunityUserCreateManyLocationInput[]
    skipDuplicates?: boolean
  }

  export type CommunityUserUpdateWithWhereUniqueWithoutLocationInput = {
    where: CommunityUserWhereUniqueInput
    data: XOR<CommunityUserUpdateWithoutLocationInput, CommunityUserUncheckedUpdateWithoutLocationInput>
  }

  export type CommunityUserUpdateManyWithWhereWithoutLocationInput = {
    where: CommunityUserScalarWhereInput
    data: XOR<CommunityUserUpdateManyMutationInput, CommunityUserUncheckedUpdateManyWithoutLocationInput>
  }

  export type CommunityUserScalarWhereInput = {
    AND?: CommunityUserScalarWhereInput | CommunityUserScalarWhereInput[]
    OR?: CommunityUserScalarWhereInput[]
    NOT?: CommunityUserScalarWhereInput | CommunityUserScalarWhereInput[]
    id?: IntFilter<"CommunityUser"> | number
    cognitoId?: StringFilter<"CommunityUser"> | string
    name?: StringFilter<"CommunityUser"> | string
    email?: StringFilter<"CommunityUser"> | string
    role?: EnumRoleFilter<"CommunityUser"> | $Enums.Role
    phone?: StringFilter<"CommunityUser"> | string
    age?: IntNullableFilter<"CommunityUser"> | number | null
    locationId?: IntFilter<"CommunityUser"> | number
    createdAt?: DateTimeFilter<"CommunityUser"> | Date | string
    updatedAt?: DateTimeFilter<"CommunityUser"> | Date | string
  }

  export type AdminCreateWithoutLocationInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AdminUncheckedCreateWithoutLocationInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AdminCreateOrConnectWithoutLocationInput = {
    where: AdminWhereUniqueInput
    create: XOR<AdminCreateWithoutLocationInput, AdminUncheckedCreateWithoutLocationInput>
  }

  export type AdminUpsertWithWhereUniqueWithoutLocationInput = {
    where: AdminWhereUniqueInput
    update: XOR<AdminUpdateWithoutLocationInput, AdminUncheckedUpdateWithoutLocationInput>
    create: XOR<AdminCreateWithoutLocationInput, AdminUncheckedCreateWithoutLocationInput>
  }

  export type AdminCreateManyLocationInputEnvelope = {
    data: AdminCreateManyLocationInput | AdminCreateManyLocationInput[]
    skipDuplicates?: boolean
  }

  export type AdminUpdateWithWhereUniqueWithoutLocationInput = {
    where: AdminWhereUniqueInput
    data: XOR<AdminUpdateWithoutLocationInput, AdminUncheckedUpdateWithoutLocationInput>
  }

  export type AdminUpdateManyWithWhereWithoutLocationInput = {
    where: AdminScalarWhereInput
    data: XOR<AdminUpdateManyMutationInput, AdminUncheckedUpdateManyWithoutLocationInput>
  }

  export type AdminScalarWhereInput = {
    AND?: AdminScalarWhereInput | AdminScalarWhereInput[]
    OR?: AdminScalarWhereInput[]
    NOT?: AdminScalarWhereInput | AdminScalarWhereInput[]
    id?: IntFilter<"Admin"> | number
    cognitoId?: StringFilter<"Admin"> | string
    name?: StringFilter<"Admin"> | string
    email?: StringFilter<"Admin"> | string
    role?: EnumRoleFilter<"Admin"> | $Enums.Role
    phone?: StringFilter<"Admin"> | string
    age?: IntNullableFilter<"Admin"> | number | null
    locationId?: IntFilter<"Admin"> | number
    createdAt?: DateTimeFilter<"Admin"> | Date | string
    updatedAt?: DateTimeFilter<"Admin"> | Date | string
  }

  export type TaskCreateWithoutLocationInput = {
    name?: string | null
    description?: string | null
    type: $Enums.TaskType
    priority?: $Enums.TaskPriority
    dateCompleted?: Date | string | null
    status?: $Enums.TaskStatus
    volunteerRequired: number
    createdAt?: Date | string
    updatedAt?: Date | string
    volunteer?: VolunteerCreateNestedOneWithoutTasksInput
    healthOfficial: HealthOfficialCreateNestedOneWithoutTasksInput
  }

  export type TaskUncheckedCreateWithoutLocationInput = {
    id?: number
    name?: string | null
    description?: string | null
    type: $Enums.TaskType
    priority?: $Enums.TaskPriority
    dateCompleted?: Date | string | null
    status?: $Enums.TaskStatus
    volunteerId?: string | null
    healthOfficialId: string
    volunteerRequired: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TaskCreateOrConnectWithoutLocationInput = {
    where: TaskWhereUniqueInput
    create: XOR<TaskCreateWithoutLocationInput, TaskUncheckedCreateWithoutLocationInput>
  }

  export type TaskUpsertWithWhereUniqueWithoutLocationInput = {
    where: TaskWhereUniqueInput
    update: XOR<TaskUpdateWithoutLocationInput, TaskUncheckedUpdateWithoutLocationInput>
    create: XOR<TaskCreateWithoutLocationInput, TaskUncheckedCreateWithoutLocationInput>
  }

  export type TaskCreateManyLocationInputEnvelope = {
    data: TaskCreateManyLocationInput | TaskCreateManyLocationInput[]
    skipDuplicates?: boolean
  }

  export type TaskUpdateWithWhereUniqueWithoutLocationInput = {
    where: TaskWhereUniqueInput
    data: XOR<TaskUpdateWithoutLocationInput, TaskUncheckedUpdateWithoutLocationInput>
  }

  export type TaskUpdateManyWithWhereWithoutLocationInput = {
    where: TaskScalarWhereInput
    data: XOR<TaskUpdateManyMutationInput, TaskUncheckedUpdateManyWithoutLocationInput>
  }

  export type HealthReportOthersCreateWithoutPatientLocationInput = {
    patientName: string
    patientAge: number
    patientGender: $Enums.Gender
    patientPhone: string
    symptoms?: HealthReportOthersCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    reporter: VolunteerCreateNestedOneWithoutHealthReportOthersInput
  }

  export type HealthReportOthersUncheckedCreateWithoutPatientLocationInput = {
    id?: number
    reporterId: string
    patientName: string
    patientAge: number
    patientGender: $Enums.Gender
    patientPhone: string
    symptoms?: HealthReportOthersCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type HealthReportOthersCreateOrConnectWithoutPatientLocationInput = {
    where: HealthReportOthersWhereUniqueInput
    create: XOR<HealthReportOthersCreateWithoutPatientLocationInput, HealthReportOthersUncheckedCreateWithoutPatientLocationInput>
  }

  export type HealthReportOthersUpsertWithWhereUniqueWithoutPatientLocationInput = {
    where: HealthReportOthersWhereUniqueInput
    update: XOR<HealthReportOthersUpdateWithoutPatientLocationInput, HealthReportOthersUncheckedUpdateWithoutPatientLocationInput>
    create: XOR<HealthReportOthersCreateWithoutPatientLocationInput, HealthReportOthersUncheckedCreateWithoutPatientLocationInput>
  }

  export type HealthReportOthersCreateManyPatientLocationInputEnvelope = {
    data: HealthReportOthersCreateManyPatientLocationInput | HealthReportOthersCreateManyPatientLocationInput[]
    skipDuplicates?: boolean
  }

  export type HealthReportOthersUpdateWithWhereUniqueWithoutPatientLocationInput = {
    where: HealthReportOthersWhereUniqueInput
    data: XOR<HealthReportOthersUpdateWithoutPatientLocationInput, HealthReportOthersUncheckedUpdateWithoutPatientLocationInput>
  }

  export type HealthReportOthersUpdateManyWithWhereWithoutPatientLocationInput = {
    where: HealthReportOthersScalarWhereInput
    data: XOR<HealthReportOthersUpdateManyMutationInput, HealthReportOthersUncheckedUpdateManyWithoutPatientLocationInput>
  }

  export type VolunteerCreateWithoutWaterQualityReportsInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    activeAssignments?: number
    tasksCompleted?: number
    peopleHelped?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutVolunteersInput
    tasks?: TaskCreateNestedManyWithoutVolunteerInput
    reports?: HealthReportSelfCreateNestedManyWithoutVolunteerInput
    healthReportOthers?: HealthReportOthersCreateNestedManyWithoutReporterInput
  }

  export type VolunteerUncheckedCreateWithoutWaterQualityReportsInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    locationId: number
    activeAssignments?: number
    tasksCompleted?: number
    peopleHelped?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    tasks?: TaskUncheckedCreateNestedManyWithoutVolunteerInput
    reports?: HealthReportSelfUncheckedCreateNestedManyWithoutVolunteerInput
    healthReportOthers?: HealthReportOthersUncheckedCreateNestedManyWithoutReporterInput
  }

  export type VolunteerCreateOrConnectWithoutWaterQualityReportsInput = {
    where: VolunteerWhereUniqueInput
    create: XOR<VolunteerCreateWithoutWaterQualityReportsInput, VolunteerUncheckedCreateWithoutWaterQualityReportsInput>
  }

  export type HealthOfficialCreateWithoutWaterQualityReportsInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    abhaId?: string | null
    age?: number | null
    licenseNumber?: string | null
    hospitalName?: string | null
    bedsAvailable?: number | null
    specialization?: HealthOfficialCreatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: number | null
    emergencyContact?: string | null
    emergencyWardsAvailable?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutHealthOfficialsInput
    hospitalLocation?: LocationCreateNestedOneWithoutHospitalHealthOfficialsInput
    reports?: HealthReportSelfCreateNestedManyWithoutHealthOfficialInput
    tasks?: TaskCreateNestedManyWithoutHealthOfficialInput
  }

  export type HealthOfficialUncheckedCreateWithoutWaterQualityReportsInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    abhaId?: string | null
    age?: number | null
    locationId: number
    licenseNumber?: string | null
    hospitalName?: string | null
    hospitalLocationId?: number | null
    bedsAvailable?: number | null
    specialization?: HealthOfficialCreatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: number | null
    emergencyContact?: string | null
    emergencyWardsAvailable?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportSelfUncheckedCreateNestedManyWithoutHealthOfficialInput
    tasks?: TaskUncheckedCreateNestedManyWithoutHealthOfficialInput
  }

  export type HealthOfficialCreateOrConnectWithoutWaterQualityReportsInput = {
    where: HealthOfficialWhereUniqueInput
    create: XOR<HealthOfficialCreateWithoutWaterQualityReportsInput, HealthOfficialUncheckedCreateWithoutWaterQualityReportsInput>
  }

  export type CommunityUserCreateWithoutWaterQualityReportsInput = {
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutCommunityUsersInput
    reports?: HealthReportSelfCreateNestedManyWithoutCommunityUserInput
  }

  export type CommunityUserUncheckedCreateWithoutWaterQualityReportsInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    locationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    reports?: HealthReportSelfUncheckedCreateNestedManyWithoutCommunityUserInput
  }

  export type CommunityUserCreateOrConnectWithoutWaterQualityReportsInput = {
    where: CommunityUserWhereUniqueInput
    create: XOR<CommunityUserCreateWithoutWaterQualityReportsInput, CommunityUserUncheckedCreateWithoutWaterQualityReportsInput>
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
    postalCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cluster?: LocationClusterUpdateOneWithoutLocationsNestedInput
    healthOfficials?: HealthOfficialUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUpdateManyWithoutHospitalLocationNestedInput
    volunteers?: VolunteerUpdateManyWithoutLocationNestedInput
    communityUsers?: CommunityUserUpdateManyWithoutLocationNestedInput
    admins?: AdminUpdateManyWithoutLocationNestedInput
    tasks?: TaskUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUpdateManyWithoutPatientLocationNestedInput
  }

  export type LocationUncheckedUpdateWithoutWaterQualityReportInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    clusterId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    healthOfficials?: HealthOfficialUncheckedUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUncheckedUpdateManyWithoutHospitalLocationNestedInput
    volunteers?: VolunteerUncheckedUpdateManyWithoutLocationNestedInput
    communityUsers?: CommunityUserUncheckedUpdateManyWithoutLocationNestedInput
    admins?: AdminUncheckedUpdateManyWithoutLocationNestedInput
    tasks?: TaskUncheckedUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUncheckedUpdateManyWithoutPatientLocationNestedInput
  }

  export type VolunteerUpsertWithoutWaterQualityReportsInput = {
    update: XOR<VolunteerUpdateWithoutWaterQualityReportsInput, VolunteerUncheckedUpdateWithoutWaterQualityReportsInput>
    create: XOR<VolunteerCreateWithoutWaterQualityReportsInput, VolunteerUncheckedCreateWithoutWaterQualityReportsInput>
    where?: VolunteerWhereInput
  }

  export type VolunteerUpdateToOneWithWhereWithoutWaterQualityReportsInput = {
    where?: VolunteerWhereInput
    data: XOR<VolunteerUpdateWithoutWaterQualityReportsInput, VolunteerUncheckedUpdateWithoutWaterQualityReportsInput>
  }

  export type VolunteerUpdateWithoutWaterQualityReportsInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    activeAssignments?: IntFieldUpdateOperationsInput | number
    tasksCompleted?: IntFieldUpdateOperationsInput | number
    peopleHelped?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutVolunteersNestedInput
    tasks?: TaskUpdateManyWithoutVolunteerNestedInput
    reports?: HealthReportSelfUpdateManyWithoutVolunteerNestedInput
    healthReportOthers?: HealthReportOthersUpdateManyWithoutReporterNestedInput
  }

  export type VolunteerUncheckedUpdateWithoutWaterQualityReportsInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    activeAssignments?: IntFieldUpdateOperationsInput | number
    tasksCompleted?: IntFieldUpdateOperationsInput | number
    peopleHelped?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tasks?: TaskUncheckedUpdateManyWithoutVolunteerNestedInput
    reports?: HealthReportSelfUncheckedUpdateManyWithoutVolunteerNestedInput
    healthReportOthers?: HealthReportOthersUncheckedUpdateManyWithoutReporterNestedInput
  }

  export type HealthOfficialUpsertWithoutWaterQualityReportsInput = {
    update: XOR<HealthOfficialUpdateWithoutWaterQualityReportsInput, HealthOfficialUncheckedUpdateWithoutWaterQualityReportsInput>
    create: XOR<HealthOfficialCreateWithoutWaterQualityReportsInput, HealthOfficialUncheckedCreateWithoutWaterQualityReportsInput>
    where?: HealthOfficialWhereInput
  }

  export type HealthOfficialUpdateToOneWithWhereWithoutWaterQualityReportsInput = {
    where?: HealthOfficialWhereInput
    data: XOR<HealthOfficialUpdateWithoutWaterQualityReportsInput, HealthOfficialUncheckedUpdateWithoutWaterQualityReportsInput>
  }

  export type HealthOfficialUpdateWithoutWaterQualityReportsInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: NullableIntFieldUpdateOperationsInput | number | null
    licenseNumber?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalName?: NullableStringFieldUpdateOperationsInput | string | null
    bedsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    specialization?: HealthOfficialUpdatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    emergencyContact?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyWardsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutHealthOfficialsNestedInput
    hospitalLocation?: LocationUpdateOneWithoutHospitalHealthOfficialsNestedInput
    reports?: HealthReportSelfUpdateManyWithoutHealthOfficialNestedInput
    tasks?: TaskUpdateManyWithoutHealthOfficialNestedInput
  }

  export type HealthOfficialUncheckedUpdateWithoutWaterQualityReportsInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    licenseNumber?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalName?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalLocationId?: NullableIntFieldUpdateOperationsInput | number | null
    bedsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    specialization?: HealthOfficialUpdatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    emergencyContact?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyWardsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportSelfUncheckedUpdateManyWithoutHealthOfficialNestedInput
    tasks?: TaskUncheckedUpdateManyWithoutHealthOfficialNestedInput
  }

  export type CommunityUserUpsertWithoutWaterQualityReportsInput = {
    update: XOR<CommunityUserUpdateWithoutWaterQualityReportsInput, CommunityUserUncheckedUpdateWithoutWaterQualityReportsInput>
    create: XOR<CommunityUserCreateWithoutWaterQualityReportsInput, CommunityUserUncheckedCreateWithoutWaterQualityReportsInput>
    where?: CommunityUserWhereInput
  }

  export type CommunityUserUpdateToOneWithWhereWithoutWaterQualityReportsInput = {
    where?: CommunityUserWhereInput
    data: XOR<CommunityUserUpdateWithoutWaterQualityReportsInput, CommunityUserUncheckedUpdateWithoutWaterQualityReportsInput>
  }

  export type CommunityUserUpdateWithoutWaterQualityReportsInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutCommunityUsersNestedInput
    reports?: HealthReportSelfUpdateManyWithoutCommunityUserNestedInput
  }

  export type CommunityUserUncheckedUpdateWithoutWaterQualityReportsInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportSelfUncheckedUpdateManyWithoutCommunityUserNestedInput
  }

  export type AlertCreateWithoutClusterInput = {
    message: string
    description: string
    disease: $Enums.Disease
    severity: $Enums.Severity
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AlertUncheckedCreateWithoutClusterInput = {
    id?: number
    message: string
    description: string
    disease: $Enums.Disease
    severity: $Enums.Severity
    createdAt?: Date | string
    updatedAt?: Date | string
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
    postalCode?: StringFilter<"Location"> | string
    clusterId?: IntNullableFilter<"Location"> | number | null
    createdAt?: DateTimeFilter<"Location"> | Date | string
    updatedAt?: DateTimeFilter<"Location"> | Date | string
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

  export type AlertScalarWhereInput = {
    AND?: AlertScalarWhereInput | AlertScalarWhereInput[]
    OR?: AlertScalarWhereInput[]
    NOT?: AlertScalarWhereInput | AlertScalarWhereInput[]
    id?: IntFilter<"Alert"> | number
    message?: StringFilter<"Alert"> | string
    description?: StringFilter<"Alert"> | string
    disease?: EnumDiseaseFilter<"Alert"> | $Enums.Disease
    severity?: EnumSeverityFilter<"Alert"> | $Enums.Severity
    clusterId?: IntFilter<"Alert"> | number
    createdAt?: DateTimeFilter<"Alert"> | Date | string
    updatedAt?: DateTimeFilter<"Alert"> | Date | string
  }

  export type LocationClusterCreateWithoutAlertsInput = {
    name: string
    description: string
    createdAt?: Date | string
    updatedAt?: Date | string
    locations?: LocationCreateNestedManyWithoutClusterInput
  }

  export type LocationClusterUncheckedCreateWithoutAlertsInput = {
    id?: number
    name: string
    description: string
    createdAt?: Date | string
    updatedAt?: Date | string
    locations?: LocationUncheckedCreateNestedManyWithoutClusterInput
  }

  export type LocationClusterCreateOrConnectWithoutAlertsInput = {
    where: LocationClusterWhereUniqueInput
    create: XOR<LocationClusterCreateWithoutAlertsInput, LocationClusterUncheckedCreateWithoutAlertsInput>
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
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    locations?: LocationUpdateManyWithoutClusterNestedInput
  }

  export type LocationClusterUncheckedUpdateWithoutAlertsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    locations?: LocationUncheckedUpdateManyWithoutClusterNestedInput
  }

  export type HealthReportSelfCreateManyHealthOfficialInput = {
    id?: number
    communityUserId?: string | null
    volunteerId?: string | null
    userType: $Enums.Role
    symptoms?: HealthReportSelfCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TaskCreateManyHealthOfficialInput = {
    id?: number
    name?: string | null
    description?: string | null
    type: $Enums.TaskType
    priority?: $Enums.TaskPriority
    dateCompleted?: Date | string | null
    status?: $Enums.TaskStatus
    locationId: number
    volunteerId?: string | null
    volunteerRequired: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WaterQualityReportCreateManyHealthOfficialInput = {
    id?: number
    communityUserId?: string | null
    volunteerId?: string | null
    userType: $Enums.Role
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: $Enums.WaterTaste
    waterLooks: $Enums.WaterLooks
    waterSource: $Enums.WaterSource
    qualityPredicted: number
    deviceId: number
    locationId: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
  }

  export type HealthReportSelfUpdateWithoutHealthOfficialInput = {
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    symptoms?: HealthReportSelfUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    volunteer?: VolunteerUpdateOneWithoutReportsNestedInput
    communityUser?: CommunityUserUpdateOneWithoutReportsNestedInput
  }

  export type HealthReportSelfUncheckedUpdateWithoutHealthOfficialInput = {
    id?: IntFieldUpdateOperationsInput | number
    communityUserId?: NullableStringFieldUpdateOperationsInput | string | null
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    symptoms?: HealthReportSelfUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportSelfUncheckedUpdateManyWithoutHealthOfficialInput = {
    id?: IntFieldUpdateOperationsInput | number
    communityUserId?: NullableStringFieldUpdateOperationsInput | string | null
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    symptoms?: HealthReportSelfUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaskUpdateWithoutHealthOfficialInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumTaskTypeFieldUpdateOperationsInput | $Enums.TaskType
    priority?: EnumTaskPriorityFieldUpdateOperationsInput | $Enums.TaskPriority
    dateCompleted?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus
    volunteerRequired?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutTasksNestedInput
    volunteer?: VolunteerUpdateOneWithoutTasksNestedInput
  }

  export type TaskUncheckedUpdateWithoutHealthOfficialInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumTaskTypeFieldUpdateOperationsInput | $Enums.TaskType
    priority?: EnumTaskPriorityFieldUpdateOperationsInput | $Enums.TaskPriority
    dateCompleted?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus
    locationId?: IntFieldUpdateOperationsInput | number
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    volunteerRequired?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaskUncheckedUpdateManyWithoutHealthOfficialInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumTaskTypeFieldUpdateOperationsInput | $Enums.TaskType
    priority?: EnumTaskPriorityFieldUpdateOperationsInput | $Enums.TaskPriority
    dateCompleted?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus
    locationId?: IntFieldUpdateOperationsInput | number
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    volunteerRequired?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportUpdateWithoutHealthOfficialInput = {
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    turbidity?: FloatFieldUpdateOperationsInput | number
    phLevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    waterTaste?: EnumWaterTasteFieldUpdateOperationsInput | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFieldUpdateOperationsInput | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFieldUpdateOperationsInput | $Enums.WaterSource
    qualityPredicted?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutWaterQualityReportNestedInput
    volunteer?: VolunteerUpdateOneWithoutWaterQualityReportsNestedInput
    communityUser?: CommunityUserUpdateOneWithoutWaterQualityReportsNestedInput
  }

  export type WaterQualityReportUncheckedUpdateWithoutHealthOfficialInput = {
    id?: IntFieldUpdateOperationsInput | number
    communityUserId?: NullableStringFieldUpdateOperationsInput | string | null
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    turbidity?: FloatFieldUpdateOperationsInput | number
    phLevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    waterTaste?: EnumWaterTasteFieldUpdateOperationsInput | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFieldUpdateOperationsInput | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFieldUpdateOperationsInput | $Enums.WaterSource
    qualityPredicted?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportUncheckedUpdateManyWithoutHealthOfficialInput = {
    id?: IntFieldUpdateOperationsInput | number
    communityUserId?: NullableStringFieldUpdateOperationsInput | string | null
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    turbidity?: FloatFieldUpdateOperationsInput | number
    phLevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    waterTaste?: EnumWaterTasteFieldUpdateOperationsInput | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFieldUpdateOperationsInput | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFieldUpdateOperationsInput | $Enums.WaterSource
    qualityPredicted?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaskCreateManyVolunteerInput = {
    id?: number
    name?: string | null
    description?: string | null
    type: $Enums.TaskType
    priority?: $Enums.TaskPriority
    dateCompleted?: Date | string | null
    status?: $Enums.TaskStatus
    locationId: number
    healthOfficialId: string
    volunteerRequired: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type HealthReportSelfCreateManyVolunteerInput = {
    id?: number
    communityUserId?: string | null
    healthOfficialId?: string | null
    userType: $Enums.Role
    symptoms?: HealthReportSelfCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type HealthReportOthersCreateManyReporterInput = {
    id?: number
    patientName: string
    patientAge: number
    patientGender: $Enums.Gender
    patientPhone: string
    patientLocationId: number
    symptoms?: HealthReportOthersCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WaterQualityReportCreateManyVolunteerInput = {
    id?: number
    communityUserId?: string | null
    healthOfficialId?: string | null
    userType: $Enums.Role
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: $Enums.WaterTaste
    waterLooks: $Enums.WaterLooks
    waterSource: $Enums.WaterSource
    qualityPredicted: number
    deviceId: number
    locationId: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
  }

  export type TaskUpdateWithoutVolunteerInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumTaskTypeFieldUpdateOperationsInput | $Enums.TaskType
    priority?: EnumTaskPriorityFieldUpdateOperationsInput | $Enums.TaskPriority
    dateCompleted?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus
    volunteerRequired?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutTasksNestedInput
    healthOfficial?: HealthOfficialUpdateOneRequiredWithoutTasksNestedInput
  }

  export type TaskUncheckedUpdateWithoutVolunteerInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumTaskTypeFieldUpdateOperationsInput | $Enums.TaskType
    priority?: EnumTaskPriorityFieldUpdateOperationsInput | $Enums.TaskPriority
    dateCompleted?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus
    locationId?: IntFieldUpdateOperationsInput | number
    healthOfficialId?: StringFieldUpdateOperationsInput | string
    volunteerRequired?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaskUncheckedUpdateManyWithoutVolunteerInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumTaskTypeFieldUpdateOperationsInput | $Enums.TaskType
    priority?: EnumTaskPriorityFieldUpdateOperationsInput | $Enums.TaskPriority
    dateCompleted?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus
    locationId?: IntFieldUpdateOperationsInput | number
    healthOfficialId?: StringFieldUpdateOperationsInput | string
    volunteerRequired?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportSelfUpdateWithoutVolunteerInput = {
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    symptoms?: HealthReportSelfUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    healthOfficial?: HealthOfficialUpdateOneWithoutReportsNestedInput
    communityUser?: CommunityUserUpdateOneWithoutReportsNestedInput
  }

  export type HealthReportSelfUncheckedUpdateWithoutVolunteerInput = {
    id?: IntFieldUpdateOperationsInput | number
    communityUserId?: NullableStringFieldUpdateOperationsInput | string | null
    healthOfficialId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    symptoms?: HealthReportSelfUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportSelfUncheckedUpdateManyWithoutVolunteerInput = {
    id?: IntFieldUpdateOperationsInput | number
    communityUserId?: NullableStringFieldUpdateOperationsInput | string | null
    healthOfficialId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    symptoms?: HealthReportSelfUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportOthersUpdateWithoutReporterInput = {
    patientName?: StringFieldUpdateOperationsInput | string
    patientAge?: IntFieldUpdateOperationsInput | number
    patientGender?: EnumGenderFieldUpdateOperationsInput | $Enums.Gender
    patientPhone?: StringFieldUpdateOperationsInput | string
    symptoms?: HealthReportOthersUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patientLocation?: LocationUpdateOneRequiredWithoutHealthReportOthersNestedInput
  }

  export type HealthReportOthersUncheckedUpdateWithoutReporterInput = {
    id?: IntFieldUpdateOperationsInput | number
    patientName?: StringFieldUpdateOperationsInput | string
    patientAge?: IntFieldUpdateOperationsInput | number
    patientGender?: EnumGenderFieldUpdateOperationsInput | $Enums.Gender
    patientPhone?: StringFieldUpdateOperationsInput | string
    patientLocationId?: IntFieldUpdateOperationsInput | number
    symptoms?: HealthReportOthersUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportOthersUncheckedUpdateManyWithoutReporterInput = {
    id?: IntFieldUpdateOperationsInput | number
    patientName?: StringFieldUpdateOperationsInput | string
    patientAge?: IntFieldUpdateOperationsInput | number
    patientGender?: EnumGenderFieldUpdateOperationsInput | $Enums.Gender
    patientPhone?: StringFieldUpdateOperationsInput | string
    patientLocationId?: IntFieldUpdateOperationsInput | number
    symptoms?: HealthReportOthersUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportUpdateWithoutVolunteerInput = {
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    turbidity?: FloatFieldUpdateOperationsInput | number
    phLevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    waterTaste?: EnumWaterTasteFieldUpdateOperationsInput | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFieldUpdateOperationsInput | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFieldUpdateOperationsInput | $Enums.WaterSource
    qualityPredicted?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutWaterQualityReportNestedInput
    healthOfficial?: HealthOfficialUpdateOneWithoutWaterQualityReportsNestedInput
    communityUser?: CommunityUserUpdateOneWithoutWaterQualityReportsNestedInput
  }

  export type WaterQualityReportUncheckedUpdateWithoutVolunteerInput = {
    id?: IntFieldUpdateOperationsInput | number
    communityUserId?: NullableStringFieldUpdateOperationsInput | string | null
    healthOfficialId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    turbidity?: FloatFieldUpdateOperationsInput | number
    phLevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    waterTaste?: EnumWaterTasteFieldUpdateOperationsInput | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFieldUpdateOperationsInput | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFieldUpdateOperationsInput | $Enums.WaterSource
    qualityPredicted?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportUncheckedUpdateManyWithoutVolunteerInput = {
    id?: IntFieldUpdateOperationsInput | number
    communityUserId?: NullableStringFieldUpdateOperationsInput | string | null
    healthOfficialId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    turbidity?: FloatFieldUpdateOperationsInput | number
    phLevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    waterTaste?: EnumWaterTasteFieldUpdateOperationsInput | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFieldUpdateOperationsInput | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFieldUpdateOperationsInput | $Enums.WaterSource
    qualityPredicted?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportSelfCreateManyCommunityUserInput = {
    id?: number
    healthOfficialId?: string | null
    volunteerId?: string | null
    userType: $Enums.Role
    symptoms?: HealthReportSelfCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WaterQualityReportCreateManyCommunityUserInput = {
    id?: number
    healthOfficialId?: string | null
    volunteerId?: string | null
    userType: $Enums.Role
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: $Enums.WaterTaste
    waterLooks: $Enums.WaterLooks
    waterSource: $Enums.WaterSource
    qualityPredicted: number
    deviceId: number
    locationId: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
  }

  export type HealthReportSelfUpdateWithoutCommunityUserInput = {
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    symptoms?: HealthReportSelfUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    healthOfficial?: HealthOfficialUpdateOneWithoutReportsNestedInput
    volunteer?: VolunteerUpdateOneWithoutReportsNestedInput
  }

  export type HealthReportSelfUncheckedUpdateWithoutCommunityUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    healthOfficialId?: NullableStringFieldUpdateOperationsInput | string | null
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    symptoms?: HealthReportSelfUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportSelfUncheckedUpdateManyWithoutCommunityUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    healthOfficialId?: NullableStringFieldUpdateOperationsInput | string | null
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    symptoms?: HealthReportSelfUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportUpdateWithoutCommunityUserInput = {
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    turbidity?: FloatFieldUpdateOperationsInput | number
    phLevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    waterTaste?: EnumWaterTasteFieldUpdateOperationsInput | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFieldUpdateOperationsInput | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFieldUpdateOperationsInput | $Enums.WaterSource
    qualityPredicted?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutWaterQualityReportNestedInput
    volunteer?: VolunteerUpdateOneWithoutWaterQualityReportsNestedInput
    healthOfficial?: HealthOfficialUpdateOneWithoutWaterQualityReportsNestedInput
  }

  export type WaterQualityReportUncheckedUpdateWithoutCommunityUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    healthOfficialId?: NullableStringFieldUpdateOperationsInput | string | null
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    turbidity?: FloatFieldUpdateOperationsInput | number
    phLevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    waterTaste?: EnumWaterTasteFieldUpdateOperationsInput | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFieldUpdateOperationsInput | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFieldUpdateOperationsInput | $Enums.WaterSource
    qualityPredicted?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportUncheckedUpdateManyWithoutCommunityUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    healthOfficialId?: NullableStringFieldUpdateOperationsInput | string | null
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    turbidity?: FloatFieldUpdateOperationsInput | number
    phLevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    waterTaste?: EnumWaterTasteFieldUpdateOperationsInput | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFieldUpdateOperationsInput | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFieldUpdateOperationsInput | $Enums.WaterSource
    qualityPredicted?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    locationId?: IntFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportUpdateWithoutLocationInput = {
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    turbidity?: FloatFieldUpdateOperationsInput | number
    phLevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    waterTaste?: EnumWaterTasteFieldUpdateOperationsInput | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFieldUpdateOperationsInput | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFieldUpdateOperationsInput | $Enums.WaterSource
    qualityPredicted?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    volunteer?: VolunteerUpdateOneWithoutWaterQualityReportsNestedInput
    healthOfficial?: HealthOfficialUpdateOneWithoutWaterQualityReportsNestedInput
    communityUser?: CommunityUserUpdateOneWithoutWaterQualityReportsNestedInput
  }

  export type WaterQualityReportUncheckedUpdateWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    communityUserId?: NullableStringFieldUpdateOperationsInput | string | null
    healthOfficialId?: NullableStringFieldUpdateOperationsInput | string | null
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    turbidity?: FloatFieldUpdateOperationsInput | number
    phLevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    waterTaste?: EnumWaterTasteFieldUpdateOperationsInput | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFieldUpdateOperationsInput | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFieldUpdateOperationsInput | $Enums.WaterSource
    qualityPredicted?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterQualityReportCreateManyLocationInput = {
    id?: number
    communityUserId?: string | null
    healthOfficialId?: string | null
    volunteerId?: string | null
    userType: $Enums.Role
    turbidity: number
    phLevel: number
    hardness: number
    tds: number
    chloramines: number
    suflates: number
    conductivity: number
    organicCarbon: number
    trihalomethanes: number
    waterTaste: $Enums.WaterTaste
    waterLooks: $Enums.WaterLooks
    waterSource: $Enums.WaterSource
    qualityPredicted: number
    deviceId: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
  }

  export type WaterQualityReportUncheckedUpdateManyWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    communityUserId?: NullableStringFieldUpdateOperationsInput | string | null
    healthOfficialId?: NullableStringFieldUpdateOperationsInput | string | null
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    userType?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    turbidity?: FloatFieldUpdateOperationsInput | number
    phLevel?: FloatFieldUpdateOperationsInput | number
    hardness?: FloatFieldUpdateOperationsInput | number
    tds?: FloatFieldUpdateOperationsInput | number
    chloramines?: FloatFieldUpdateOperationsInput | number
    suflates?: FloatFieldUpdateOperationsInput | number
    conductivity?: FloatFieldUpdateOperationsInput | number
    organicCarbon?: FloatFieldUpdateOperationsInput | number
    trihalomethanes?: FloatFieldUpdateOperationsInput | number
    waterTaste?: EnumWaterTasteFieldUpdateOperationsInput | $Enums.WaterTaste
    waterLooks?: EnumWaterLooksFieldUpdateOperationsInput | $Enums.WaterLooks
    waterSource?: EnumWaterSourceFieldUpdateOperationsInput | $Enums.WaterSource
    qualityPredicted?: FloatFieldUpdateOperationsInput | number
    deviceId?: IntFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthOfficialUpdateWithoutLocationInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: NullableIntFieldUpdateOperationsInput | number | null
    licenseNumber?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalName?: NullableStringFieldUpdateOperationsInput | string | null
    bedsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    specialization?: HealthOfficialUpdatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    emergencyContact?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyWardsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hospitalLocation?: LocationUpdateOneWithoutHospitalHealthOfficialsNestedInput
    reports?: HealthReportSelfUpdateManyWithoutHealthOfficialNestedInput
    tasks?: TaskUpdateManyWithoutHealthOfficialNestedInput
    waterQualityReports?: WaterQualityReportUpdateManyWithoutHealthOfficialNestedInput
  }

  export type HealthOfficialUncheckedUpdateWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: NullableIntFieldUpdateOperationsInput | number | null
    licenseNumber?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalName?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalLocationId?: NullableIntFieldUpdateOperationsInput | number | null
    bedsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    specialization?: HealthOfficialUpdatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    emergencyContact?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyWardsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportSelfUncheckedUpdateManyWithoutHealthOfficialNestedInput
    tasks?: TaskUncheckedUpdateManyWithoutHealthOfficialNestedInput
    waterQualityReports?: WaterQualityReportUncheckedUpdateManyWithoutHealthOfficialNestedInput
  }

  export type HealthOfficialCreateManyLocationInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    abhaId?: string | null
    age?: number | null
    licenseNumber?: string | null
    hospitalName?: string | null
    hospitalLocationId?: number | null
    bedsAvailable?: number | null
    specialization?: HealthOfficialCreatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: number | null
    emergencyContact?: string | null
    emergencyWardsAvailable?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type HealthOfficialUncheckedUpdateManyWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: NullableIntFieldUpdateOperationsInput | number | null
    licenseNumber?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalName?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalLocationId?: NullableIntFieldUpdateOperationsInput | number | null
    bedsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    specialization?: HealthOfficialUpdatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    emergencyContact?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyWardsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthOfficialUpdateWithoutHospitalLocationInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: NullableIntFieldUpdateOperationsInput | number | null
    licenseNumber?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalName?: NullableStringFieldUpdateOperationsInput | string | null
    bedsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    specialization?: HealthOfficialUpdatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    emergencyContact?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyWardsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutHealthOfficialsNestedInput
    reports?: HealthReportSelfUpdateManyWithoutHealthOfficialNestedInput
    tasks?: TaskUpdateManyWithoutHealthOfficialNestedInput
    waterQualityReports?: WaterQualityReportUpdateManyWithoutHealthOfficialNestedInput
  }

  export type HealthOfficialUncheckedUpdateWithoutHospitalLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    licenseNumber?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalName?: NullableStringFieldUpdateOperationsInput | string | null
    bedsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    specialization?: HealthOfficialUpdatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    emergencyContact?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyWardsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportSelfUncheckedUpdateManyWithoutHealthOfficialNestedInput
    tasks?: TaskUncheckedUpdateManyWithoutHealthOfficialNestedInput
    waterQualityReports?: WaterQualityReportUncheckedUpdateManyWithoutHealthOfficialNestedInput
  }

  export type HealthOfficialCreateManyHospitalLocationInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    abhaId?: string | null
    age?: number | null
    locationId: number
    licenseNumber?: string | null
    hospitalName?: string | null
    bedsAvailable?: number | null
    specialization?: HealthOfficialCreatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: number | null
    emergencyContact?: string | null
    emergencyWardsAvailable?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type HealthOfficialUncheckedUpdateManyWithoutHospitalLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    abhaId?: NullableStringFieldUpdateOperationsInput | string | null
    age?: NullableIntFieldUpdateOperationsInput | number | null
    locationId?: IntFieldUpdateOperationsInput | number
    licenseNumber?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalName?: NullableStringFieldUpdateOperationsInput | string | null
    bedsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    specialization?: HealthOfficialUpdatespecializationInput | $Enums.Specialization[]
    doctorsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    emergencyContact?: NullableStringFieldUpdateOperationsInput | string | null
    emergencyWardsAvailable?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VolunteerUpdateWithoutLocationInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    activeAssignments?: IntFieldUpdateOperationsInput | number
    tasksCompleted?: IntFieldUpdateOperationsInput | number
    peopleHelped?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tasks?: TaskUpdateManyWithoutVolunteerNestedInput
    reports?: HealthReportSelfUpdateManyWithoutVolunteerNestedInput
    healthReportOthers?: HealthReportOthersUpdateManyWithoutReporterNestedInput
    waterQualityReports?: WaterQualityReportUpdateManyWithoutVolunteerNestedInput
  }

  export type VolunteerUncheckedUpdateWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    activeAssignments?: IntFieldUpdateOperationsInput | number
    tasksCompleted?: IntFieldUpdateOperationsInput | number
    peopleHelped?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tasks?: TaskUncheckedUpdateManyWithoutVolunteerNestedInput
    reports?: HealthReportSelfUncheckedUpdateManyWithoutVolunteerNestedInput
    healthReportOthers?: HealthReportOthersUncheckedUpdateManyWithoutReporterNestedInput
    waterQualityReports?: WaterQualityReportUncheckedUpdateManyWithoutVolunteerNestedInput
  }

  export type VolunteerCreateManyLocationInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    activeAssignments?: number
    tasksCompleted?: number
    peopleHelped?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VolunteerUncheckedUpdateManyWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    activeAssignments?: IntFieldUpdateOperationsInput | number
    tasksCompleted?: IntFieldUpdateOperationsInput | number
    peopleHelped?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommunityUserUpdateWithoutLocationInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportSelfUpdateManyWithoutCommunityUserNestedInput
    waterQualityReports?: WaterQualityReportUpdateManyWithoutCommunityUserNestedInput
  }

  export type CommunityUserUncheckedUpdateWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: HealthReportSelfUncheckedUpdateManyWithoutCommunityUserNestedInput
    waterQualityReports?: WaterQualityReportUncheckedUpdateManyWithoutCommunityUserNestedInput
  }

  export type CommunityUserCreateManyLocationInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CommunityUserUncheckedUpdateManyWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminUpdateWithoutLocationInput = {
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminUncheckedUpdateWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminCreateManyLocationInput = {
    id?: number
    cognitoId: string
    name: string
    email: string
    role?: $Enums.Role
    phone: string
    age?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AdminUncheckedUpdateManyWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    cognitoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    phone?: StringFieldUpdateOperationsInput | string
    age?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaskUpdateWithoutLocationInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumTaskTypeFieldUpdateOperationsInput | $Enums.TaskType
    priority?: EnumTaskPriorityFieldUpdateOperationsInput | $Enums.TaskPriority
    dateCompleted?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus
    volunteerRequired?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    volunteer?: VolunteerUpdateOneWithoutTasksNestedInput
    healthOfficial?: HealthOfficialUpdateOneRequiredWithoutTasksNestedInput
  }

  export type TaskUncheckedUpdateWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumTaskTypeFieldUpdateOperationsInput | $Enums.TaskType
    priority?: EnumTaskPriorityFieldUpdateOperationsInput | $Enums.TaskPriority
    dateCompleted?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    healthOfficialId?: StringFieldUpdateOperationsInput | string
    volunteerRequired?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaskCreateManyLocationInput = {
    id?: number
    name?: string | null
    description?: string | null
    type: $Enums.TaskType
    priority?: $Enums.TaskPriority
    dateCompleted?: Date | string | null
    status?: $Enums.TaskStatus
    volunteerId?: string | null
    healthOfficialId: string
    volunteerRequired: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TaskUncheckedUpdateManyWithoutLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumTaskTypeFieldUpdateOperationsInput | $Enums.TaskType
    priority?: EnumTaskPriorityFieldUpdateOperationsInput | $Enums.TaskPriority
    dateCompleted?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus
    volunteerId?: NullableStringFieldUpdateOperationsInput | string | null
    healthOfficialId?: StringFieldUpdateOperationsInput | string
    volunteerRequired?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportOthersUpdateWithoutPatientLocationInput = {
    patientName?: StringFieldUpdateOperationsInput | string
    patientAge?: IntFieldUpdateOperationsInput | number
    patientGender?: EnumGenderFieldUpdateOperationsInput | $Enums.Gender
    patientPhone?: StringFieldUpdateOperationsInput | string
    symptoms?: HealthReportOthersUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reporter?: VolunteerUpdateOneRequiredWithoutHealthReportOthersNestedInput
  }

  export type HealthReportOthersUncheckedUpdateWithoutPatientLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    reporterId?: StringFieldUpdateOperationsInput | string
    patientName?: StringFieldUpdateOperationsInput | string
    patientAge?: IntFieldUpdateOperationsInput | number
    patientGender?: EnumGenderFieldUpdateOperationsInput | $Enums.Gender
    patientPhone?: StringFieldUpdateOperationsInput | string
    symptoms?: HealthReportOthersUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthReportOthersCreateManyPatientLocationInput = {
    id?: number
    reporterId: string
    patientName: string
    patientAge: number
    patientGender: $Enums.Gender
    patientPhone: string
    symptoms?: HealthReportOthersCreatesymptomsInput | string[]
    diseasePredicted: $Enums.Disease
    severity: number
    status: $Enums.ReportStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type HealthReportOthersUncheckedUpdateManyWithoutPatientLocationInput = {
    id?: IntFieldUpdateOperationsInput | number
    reporterId?: StringFieldUpdateOperationsInput | string
    patientName?: StringFieldUpdateOperationsInput | string
    patientAge?: IntFieldUpdateOperationsInput | number
    patientGender?: EnumGenderFieldUpdateOperationsInput | $Enums.Gender
    patientPhone?: StringFieldUpdateOperationsInput | string
    symptoms?: HealthReportOthersUpdatesymptomsInput | string[]
    diseasePredicted?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: FloatFieldUpdateOperationsInput | number
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertCreateManyClusterInput = {
    id?: number
    message: string
    description: string
    disease: $Enums.Disease
    severity: $Enums.Severity
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LocationUpdateWithoutClusterInput = {
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUpdateManyWithoutLocationNestedInput
    healthOfficials?: HealthOfficialUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUpdateManyWithoutHospitalLocationNestedInput
    volunteers?: VolunteerUpdateManyWithoutLocationNestedInput
    communityUsers?: CommunityUserUpdateManyWithoutLocationNestedInput
    admins?: AdminUpdateManyWithoutLocationNestedInput
    tasks?: TaskUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUpdateManyWithoutPatientLocationNestedInput
  }

  export type LocationUncheckedUpdateWithoutClusterInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    WaterQualityReport?: WaterQualityReportUncheckedUpdateManyWithoutLocationNestedInput
    healthOfficials?: HealthOfficialUncheckedUpdateManyWithoutLocationNestedInput
    hospitalHealthOfficials?: HealthOfficialUncheckedUpdateManyWithoutHospitalLocationNestedInput
    volunteers?: VolunteerUncheckedUpdateManyWithoutLocationNestedInput
    communityUsers?: CommunityUserUncheckedUpdateManyWithoutLocationNestedInput
    admins?: AdminUncheckedUpdateManyWithoutLocationNestedInput
    tasks?: TaskUncheckedUpdateManyWithoutLocationNestedInput
    healthReportOthers?: HealthReportOthersUncheckedUpdateManyWithoutPatientLocationNestedInput
  }

  export type LocationUncheckedUpdateManyWithoutClusterInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    postalCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertUpdateWithoutClusterInput = {
    message?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    disease?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertUncheckedUpdateWithoutClusterInput = {
    id?: IntFieldUpdateOperationsInput | number
    message?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    disease?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertUncheckedUpdateManyWithoutClusterInput = {
    id?: IntFieldUpdateOperationsInput | number
    message?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    disease?: EnumDiseaseFieldUpdateOperationsInput | $Enums.Disease
    severity?: EnumSeverityFieldUpdateOperationsInput | $Enums.Severity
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