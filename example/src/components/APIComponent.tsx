import React from "react";
import { useAPI } from "api-store";

export interface APIComponentProps {
  apiKey?: symbol;
}

const api = () =>
  new Promise<string>((resolve) =>
    setTimeout(() => resolve(new Date().toISOString()), 3000)
  );

export const APIComponent: React.FC<APIComponentProps> = (props) => {
  const { apiKey = Symbol() } = props;
  const { loaded, loading, res, invoke } = useAPI<string, typeof api>({
    key: apiKey,
    fn: api,
  });

  React.useEffect(() => {
    invoke();
  }, [invoke]);

  const onClick = React.useCallback(() => {
    invoke();
  }, [invoke]);

  return (
    <div>
      {loading && <div>loading</div>}
      {!loading && loaded && <div>{res}</div>}
      <button onClick={onClick}>refresh</button>
    </div>
  );
};
