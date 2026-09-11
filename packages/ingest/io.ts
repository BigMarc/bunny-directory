// Everything in the package that touches the outside world: HTTP with retry, the durable store, Railway.
import { fetchWithRetry, type Fetch } from '@directory/core/store.ts';

export { dirStore, fetchWithRetry, httpStore, openStore, readJson, writeJson, type Fetch, type Store } from '@directory/core/store.ts';

export const log = {
  info: (msg: string): void => console.log(`ingest: ${msg}`),
  error: (msg: string): void => console.error(`ingest ERROR: ${msg}`),
};

// ---------------------------------------------------------------------------
// Railway — prompt 02 stage 10. Redeploys the service(s) owning the changed locales.
// With the single-service deploy (docs/investigations/single-service-deploy.md) RAILWAY_SERVICE names the
// one service that builds all six, and any number of changed locales collapses into a single redeploy.
// UNVERIFIED against a live token: field names follow Railway's public GraphQL API.
// ---------------------------------------------------------------------------

const RAILWAY_GQL = 'https://backboard.railway.com/graphql/v2';
type Edges = { edges: { node: { id: string; name: string } }[] };
export type RailwayConfig = { token: string; projectId: string; environment: string; service?: string };

/** The Railway service that rebuilds a locale: the one shared service when set, else the per-locale one. */
export const serviceFor = (locale: string, service?: string): string => service ?? `web-${locale}`;

export async function triggerRedeploys<L extends string>(locales: readonly L[], cfg: RailwayConfig, fetchFn: Fetch): Promise<L[]> {
  const gql = async <T>(query: string, variables: Record<string, string>): Promise<T> => {
    const init: RequestInit = { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${cfg.token}` }, body: JSON.stringify({ query, variables }) };
    const res = await fetchWithRetry(RAILWAY_GQL, init, fetchFn);
    const json = (await res.json()) as { data?: T; errors?: { message: string }[] };
    if (json.errors?.length || !json.data) throw new Error(`Railway API: ${json.errors?.map((e) => e.message).join('; ') ?? 'empty response'}`);
    return json.data;
  };
  const { project } = await gql<{ project: { services: Edges; environments: Edges } }>(
    'query($id:String!){project(id:$id){services{edges{node{id name}}}environments{edges{node{id name}}}}}',
    { id: cfg.projectId },
  );
  const environmentId = project.environments.edges.find((e) => e.node.name === cfg.environment)?.node.id;
  if (!environmentId) throw new Error(`Railway environment "${cfg.environment}" not found in project ${cfg.projectId}`);
  const triggered: L[] = [];
  const redeployed = new Set<string>();
  for (const locale of locales) {
    const name = serviceFor(locale, cfg.service);
    const serviceId = project.services.edges.find((e) => e.node.name === name)?.node.id;
    if (!serviceId) {
      log.error(`Railway service ${name} not found — not redeployed`);
      continue;
    }
    // One service can own several locales: redeploy it once, but report every locale it covers so their
    // manifests commit together. A second mutation would only cancel the build the first one started.
    if (!redeployed.has(name)) {
      await gql('mutation($serviceId:String!,$environmentId:String!){serviceInstanceRedeploy(serviceId:$serviceId,environmentId:$environmentId)}', { serviceId, environmentId });
      redeployed.add(name);
    }
    triggered.push(locale);
  }
  return triggered;
}

export type Env = Record<string, string | undefined>;
