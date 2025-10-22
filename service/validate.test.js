const {describe, test, expect} = require('@jest/globals');
const {validateEcmascriptText: validateText, validateDomainZone} = require("./validate");


describe('validateEcmascriptText', () => {
    test('should return true if ECMAScript is provided', () => {
        expect(validateText('    ecmascript')).toBe(true);
        expect(validateText('ecmascript')).toBe(true);
        expect(validateText('   ecmascript6')).toBe(true);
        expect(validateText('  ecmascript16')).toBe(true);
        expect(validateText('  ECMAScript')).toBe(true);
    });

    test('should return true if ECMAScript is not provided', () => {
        expect(validateText('    ecmascrip')).toBe(false);
        expect(validateText('ecmascript0')).toBe(false);
        expect(validateText('   ecmascript19')).toBe(false);
        expect(validateText('10  ecmascript16')).toBe(false);
    });
})

describe('validateDomainZone', () => {
    test('domain is valid', () => {
        expect(validateDomainZone('abrakadabra.il')).toBe(true);
        expect(validateDomainZone('abrakadabra.com')).toBe(true);
        expect(validateDomainZone('abrakadabra.org')).toBe(true);
        expect(validateDomainZone('abra-kadabra.il')).toBe(true);
        expect(validateDomainZone('abrakadabra2025.il')).toBe(true);
        expect(validateDomainZone('abra_kadabra2025.il')).toBe(true);
    });

    test('domain is not valid', () => {
        expect(validateDomainZone('abrakadabra.ru')).toBe(false);
        expect(validateDomainZone('com')).toBe(false);
        expect(validateDomainZone('abrakadabraorg')).toBe(false);
        expect(validateDomainZone('abra$kadabra.il')).toBe(false);
    });
})