/**
 * Actor endpoints. Actors, actor sources and actor roles created by these tests are deleted
 * afterwards, which requires a moderator account.
 */

import * as assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";

import {
	createActor,
	createActorRole,
	createActorSource,
	deleteActor,
	deleteActorRole,
	deleteActorSource,
	getActor,
	getActorHistory,
	getActorRole,
	getActorRoles,
	getActors,
	getActorSource,
	getActorSources,
	searchActors,
	updateActor,
	updateActorRole,
	updateActorSource,
	type Config,
} from "../../src/index.ts";
import {
	anonymous,
	contributorCredentials,
	getStatus,
	labelPrefix,
	login,
	moderatorCredentials,
} from "./helpers.ts";

describe("actors, public", () => {
	it("lists, reads and searches actors", async () => {
		const { data: list } = await getActors(anonymous, { perpage: 2 });
		assert.equal(list.actors.length, 2);
		const actor = list.actors[0]!;
		assert.equal(actor.email, undefined, "emails are only included for moderators");

		const { data } = await getActor(anonymous, { id: actor.id, items: true });
		assert.equal(data.id, actor.id);
		assert.ok(Array.isArray(data.items));
		const { data: withoutItems } = await getActor(anonymous, { id: actor.id });
		assert.equal(withoutItems.items, undefined);

		const { data: history } = await getActorHistory(anonymous, { id: actor.id });
		assert.ok(Array.isArray(history));

		const { data: results } = await searchActors(anonymous, { q: actor.name, perpage: 5 });
		assert.ok(results.actors.length > 0);
	});

	it("returns actor sources and roles", async () => {
		const { data: sources } = await getActorSources(anonymous);
		assert.ok(sources.length > 0);
		const { data: source } = await getActorSource(anonymous, { code: sources[0]!.code });
		assert.deepEqual(source, sources[0]);

		const { data: roles } = await getActorRoles(anonymous);
		assert.ok(roles.length > 0);
		const { data: role } = await getActorRole(anonymous, { code: roles[0]!.code });
		assert.deepEqual(role, roles[0]);
	});
});

describe("actors as contributor and moderator", { skip: moderatorCredentials == null }, () => {
	let contributor: Config;
	let moderator: Config;
	const actors = new Set<number>();
	const sources = new Set<string>();
	const roles = new Set<string>();
	const code = `api-client-sshoc-test-${String(Date.now())}`;

	before(async () => {
		contributor = await login(contributorCredentials.username, contributorCredentials.password);
		moderator = await login(moderatorCredentials!.username, moderatorCredentials!.password);
	});

	after(async () => {
		for (const id of actors) await getStatus(deleteActor(moderator, { id }));
		for (const code of sources) await getStatus(deleteActorSource(moderator, { code }));
		for (const code of roles) await getStatus(deleteActorRole(moderator, { code }));
	});

	it("creates and updates actors as contributor, deletes as moderator", async () => {
		const { data: affiliation } = await createActor(contributor, {
			body: { name: `${labelPrefix} affiliation` },
		});
		actors.add(affiliation.id);
		const { data: actor } = await createActor(contributor, {
			body: {
				name: `${labelPrefix} actor`,
				email: "test@example.org",
				affiliations: [{ id: affiliation.id }],
			},
		});
		actors.add(actor.id);
		assert.deepEqual(
			actor.affiliations.map((actor) => actor.id),
			[affiliation.id],
		);

		const { data: updated } = await updateActor(contributor, {
			id: actor.id,
			body: { name: `${labelPrefix} actor, updated` },
		});
		assert.equal(updated.name, `${labelPrefix} actor, updated`);
		assert.deepEqual(updated.affiliations, []);

		const { data: asModerator } = await getActor(moderator, { id: actor.id });
		assert.equal(asModerator.email, undefined, "email removed by the update");

		assert.equal(await getStatus(deleteActor(contributor, { id: actor.id })), 403);
		for (const id of [actor.id, affiliation.id]) {
			await deleteActor(moderator, { id });
			actors.delete(id);
			assert.equal(await getStatus(getActor(anonymous, { id })), 404);
		}
	});

	it("creates, updates and deletes actor sources and roles as moderator", async () => {
		const { data: source } = await createActorSource(moderator, {
			body: {
				code,
				label: "api-client-sshoc test",
				urlTemplate: "https://example.org/{source-actor-id}",
			},
		});
		sources.add(code);
		assert.equal(source.code, code);
		const { data: updatedSource } = await updateActorSource(moderator, {
			code,
			body: { label: "api-client-sshoc test, updated" },
		});
		assert.equal(updatedSource.code, code);
		assert.equal(updatedSource.label, "api-client-sshoc test, updated");
		await deleteActorSource(moderator, { code });
		sources.delete(code);
		assert.equal(await getStatus(getActorSource(anonymous, { code })), 404);

		const { data: role } = await createActorRole(moderator, {
			body: { code, label: "api-client-sshoc test" },
		});
		roles.add(code);
		assert.equal(role.code, code);
		const { data: updatedRole } = await updateActorRole(moderator, {
			code,
			body: { label: "api-client-sshoc test, updated" },
		});
		assert.equal(updatedRole.code, code);
		assert.equal(updatedRole.label, "api-client-sshoc test, updated");
		await deleteActorRole(moderator, { code });
		roles.delete(code);
		assert.equal(await getStatus(getActorRole(anonymous, { code })), 404);
	});
});
