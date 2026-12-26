// permissions.js

/**
 * Checks whether the user has a specific permission scope.
 * @param {Array} userScopes - List of permission scopes assigned to the user.
 * @param {String} requiredScope - Permission scope to check.
 * @returns {Boolean}
 */
export const hasPermission = (userScopes, requiredScope) => {
    return userScopes.includes(requiredScope);
};

/**
 * Checks whether the user has at least one of the required permission scopes.
 * @param {Array} userScopes - List of permission scopes assigned to the user.
 * @param {Array} requiredScopes - Permission scopes to check.
 * @returns {Boolean}
 */
export const hasAnyPermission = (userScopes, requiredScopes) => {
    return requiredScopes.some(scope => userScopes.includes(scope));
};

/**
 * Checks whether the user has all of the required permission scopes.
 * @param {Array} userScopes - List of permission scopes assigned to the user.
 * @param {Array} requiredScopes - Permission scopes to check.
 * @returns {Boolean}
 */
export const hasAllPermissions = (userScopes, requiredScopes) => {
    return requiredScopes.every(scope => userScopes.includes(scope));
};
