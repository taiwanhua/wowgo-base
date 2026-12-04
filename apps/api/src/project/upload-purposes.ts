import type { UploadPurposeDefinition } from "../storage/upload-purpose-registry";

/**
 * 專案登記的上傳用途(STRUCT-12 api 的固定入口之一,只由 `storage/upload-rules.ts` 合成)。
 * 每筆只有 `key` 必填;bucket、前綴、檔型、大小上限、誰能上傳、上傳 / 讀取網址效期沒設就用底座預設
 * (私有、key 轉小寫連字號、png / jpg / webp、2MB、登入即可、10 分鐘、`GCS_SIGNED_URL_TTL`)。
 * key 不可與底座(`BASE_UPLOAD_PURPOSES`)重複。前端的圖片壓縮參數由使用方傳給底座的壓縮工具,不登記在這裡。
 *
 * ```ts
 * { key: "STORE_PHOTO", pathPrefix: "store-photos", permissions: ["stores.edit"] }
 * ```
 */
export const PROJECT_UPLOAD_PURPOSES: readonly UploadPurposeDefinition[] = [];
