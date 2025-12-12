import { test } from "../utils/fixtures";
import { expect } from "../utils/custom-expect";
import articleRequestPayload from "../request-objects/POST-article.json";
import { faker } from "@faker-js/faker";
import { getNewRandomArticle } from "../utils/data-generator";

test("Get Articles", async ({ api }) => {
  const response = await api
    .path("/articles")
    .params({ limit: 10, offset: 0 })
    .getRequest(200);
  await expect(response).shouldMatchSchema("articles", "GET_articles");
  expect(response.articles.length).shouldBeLessThanOrEqual(10);
  expect(response.articlesCount).shouldBeLessThanOrEqual(10);
});

test("Get Tags", async ({ api }) => {
  const response = await api.path("/tags").getRequest(200);
  await expect(response).shouldMatchSchema("tags", "GET_tags");
  expect(response.tags[0]).shouldEqual("Test");
  expect(response.tags.length).shouldBeLessThanOrEqual(10);
});

test("Create and Delete Article", async ({ api }) => {
  const articleRequest = getNewRandomArticle()
  const createArticleResponse = await api
    .path("/articles")
    .body(articleRequest)
    .postRequest(201);
  await expect(createArticleResponse).shouldMatchSchema(
    "articles",
    "POST_articles"
  );
  expect(createArticleResponse.article.title).shouldEqual(articleRequest.article.title);
  const slugId = createArticleResponse.article.slug;

  const articlesResponse = await api
    .path("/articles")
    .params({ limit: 10, offset: 0 })
    .getRequest(200);
  await expect(articlesResponse).shouldMatchSchema("articles", "GET_articles");
  expect(articlesResponse.articles[0].title).shouldEqual(articleRequest.article.title);

  await api.path(`/articles/${slugId}`).deleteRequest(204);

  const articlesResponseTwo = await api
    .path("/articles")
    .params({ limit: 10, offset: 0 })
    .getRequest(200);
  await expect(articlesResponseTwo).shouldMatchSchema(
    "articles",
    "GET_articles"
  );
  expect(articlesResponseTwo.articles[0].title).not.shouldEqual(articleRequest.article.title);
});

test("Create, Update and Delete Article", async ({ api }) => {
    const articleTitle = faker.lorem.sentence(5)
  articleRequestPayload.article.title = articleTitle
  const createArticleResponse = await api
    .path("/articles")
    .body(articleRequestPayload)
    .postRequest(201);
  await expect(createArticleResponse).shouldMatchSchema(
    "articles",
    "POST_articles"
  );
  expect(createArticleResponse.article.title).shouldEqual(articleTitle);
  const slugId = createArticleResponse.article.slug;

  const updatedArticleTitle = faker.lorem.sentence(5)
  articleRequestPayload.article.title = updatedArticleTitle
  const updateArticleResponse = await api
    .path(`/articles/${slugId}`)
    .body(articleRequestPayload)
    .putRequest(200);
  await expect(updateArticleResponse).shouldMatchSchema("articles", "PUT_articles");
  expect(updateArticleResponse.article.title).shouldEqual(updatedArticleTitle);

  const newSlugId = updateArticleResponse.article.slug;
  const articlesResponseThree = await api
    .path(`/articles`)
    .params({ limit: 10, offset: 0 })
    .getRequest(200);
  await expect(articlesResponseThree).shouldMatchSchema("articles", "GET_articles");
  expect(articlesResponseThree.articles[0].title).shouldEqual(updatedArticleTitle);

  await api.path(`/articles/${newSlugId}`).deleteRequest(204);

  const articlesResponseTwo = await api
    .path("/articles")
    .params({ limit: 10, offset: 0 })
    .getRequest(200);
  await expect(articlesResponseTwo).shouldMatchSchema(
    "articles",
    "GET_articles"
  );
  expect(articlesResponseTwo.articles[0].title).not.shouldEqual(updatedArticleTitle);
});

