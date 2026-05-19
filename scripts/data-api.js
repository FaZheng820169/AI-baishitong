/**
 * AI百事通 - 数据访问层
 * 提供统一的数据访问接口
 */

// 新闻/资源数据（从 AI资源数据库提取）
function getNewsData() {
    if (window.aiResourcesDatabase) {
        const all = [];
        Object.values(window.aiResourcesDatabase).forEach(cat => {
            if (cat.resources) all.push(...cat.resources);
        });
        return all;
    }
    return window.newsDatabase || [];
}

// 工具数据
function getToolsData() {
    return window.aiToolsDatabase || [];
}

// 模型数据
function getModelsData() {
    return window.aiModelDatabase?.enterpriseModels || [];
}

// 知识数据
function getKnowledgeData() {
    return window.knowledgeDatabase || [];
}

// 公司数据
function getCompaniesData() {
    return window.companiesDatabase || [];
}

// 芯片数据
function getChipsData() {
    return window.chipsDatabase || [];
}

// 框架数据
function getFrameworksData() {
    return window.frameworksDatabase || [];
}

// 数据集数据
function getDatasetsData() {
    return window.datasetsDatabase || [];
}

// 政策数据
function getPoliciesData() {
    return window.policiesDatabase || [];
}
