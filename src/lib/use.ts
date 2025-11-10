export const __use =
  function __use<TValue>(promise: Promise<TValue>) {
    const decoratedPromise = decoratePromise(promise);

    switch (decoratedPromise.status) {
      case "pending":
        throw decoratedPromise;
      case "rejected":
        throw decoratedPromise.reason;
      case "fulfilled":
        return decoratedPromise.value;
    }
  };

function decoratePromise<TValue>(
  promise: Promise<TValue>
): DecoratedPromise<TValue> {
  if (isDecoratedPromise(promise)) {
    return promise;
  }

  const pendingPromise = promise as PendingPromise<TValue>;
  pendingPromise.status = "pending";

  pendingPromise.then(
    (value) => {
      if (pendingPromise.status === "pending") {
        const fulfilledPromise =
          pendingPromise as unknown as FulfilledPromise<TValue>;

        fulfilledPromise.status = "fulfilled";
        fulfilledPromise.value = value;
      }
    },
    (reason: unknown) => {
      if (pendingPromise.status === "pending") {
        const rejectedPromise =
          pendingPromise as unknown as RejectedPromise<TValue>;

        rejectedPromise.status = "rejected";
        rejectedPromise.reason = reason;
      }
    }
  );

  return promise as DecoratedPromise<TValue>;
}

type DecoratedPromise<TValue> =
  | PendingPromise<TValue>
  | FulfilledPromise<TValue>
  | RejectedPromise<TValue>;

interface RejectedPromise<TValue> extends Promise<TValue> {
  status: "rejected";
  reason: unknown;
}

interface FulfilledPromise<TValue> extends Promise<TValue> {
  status: "fulfilled";
  value: TValue;
}

interface PendingPromise<TValue> extends Promise<TValue> {
  status: "pending";
}

function isDecoratedPromise<TValue>(
  promise: Promise<TValue>
): promise is DecoratedPromise<TValue> {
  return "status" in promise;
}
