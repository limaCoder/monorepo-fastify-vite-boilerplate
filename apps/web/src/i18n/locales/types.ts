import type en from './en/translation.json';

type Primitive = null | undefined | string | number | boolean | symbol | bigint;

type IsEqual<T1, T2> = T1 extends T2
  ? (<G>() => G extends T1 ? 1 : 2) extends <G>() => G extends T2 ? 1 : 2
    ? true
    : false
  : false;

type AnyIsEqual<T1, T2> = T1 extends T2 ? (IsEqual<T1, T2> extends true ? true : never) : never;

type IsTuple<T extends readonly unknown[]> = number extends T['length'] ? false : true;

type TupleKeys<T extends readonly unknown[]> = Exclude<keyof T, keyof unknown[]>;

type ArrayKey = number;

type FieldValues = Record<string, unknown>;

type PathImpl<K extends string | number, V, TraversedTypes> = V extends Primitive
  ? `${K}`
  : true extends AnyIsEqual<TraversedTypes, V>
    ? `${K}`
    : `${K}` | `${K}.${PathInternal<V, TraversedTypes | V>}`;

type PathInternal<T, TraversedTypes = T> =
  T extends ReadonlyArray<infer V>
    ? IsTuple<T> extends true
      ? {
          [K in TupleKeys<T>]-?: PathImpl<K & string, T[K], TraversedTypes>;
        }[TupleKeys<T>]
      : PathImpl<ArrayKey, V, TraversedTypes>
    : {
        [K in keyof T]-?: PathImpl<K & string, T[K], TraversedTypes>;
      }[keyof T];

type Path<T> = T extends unknown ? PathInternal<T> : never;

type FieldPath<TFieldValues extends FieldValues> = Path<TFieldValues>;

export type DictionaryPath = FieldPath<typeof en>;
