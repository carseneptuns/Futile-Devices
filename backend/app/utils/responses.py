"""Every API response uses the same envelope: {success, data} or {success, error}."""

from flask import jsonify


def success(data=None, status=200):
    return jsonify({"success": True, "data": data}), status


def error(code, message, status=400):
    return jsonify({"success": False, "error": {"code": code, "message": message}}), status
